import type { EffectScope } from "vue";
import type { AnyFn } from "~/types";

/**
 * Based on VueUse: createGlobalState, adapted to Nuxt SSR
 *
 * https://vueuse.org/shared/createGlobalState
 * https://github.com/vueuse/vueuse/blob/main/packages/shared/createGlobalState/index.ts
 */
export function createGlobalStateSSR<Fn extends AnyFn>(stateFactory: Fn): Fn {
  return ((...args: any[]) => {
    const nuxtApp = useNuxtApp();
    const globalStates = (nuxtApp.__globalStates ??= new Map()) as Map<
      Fn,
      { scope: EffectScope; state: ReturnType<Fn> }
    >;

    if (!globalStates.has(stateFactory)) {
      const scope = effectScope(true);
      globalStates.set(stateFactory, {
        scope,
        state: scope.run(() => stateFactory(...args)),
      });

      nuxtApp.hook("app:beforeMount", () => {
        onScopeDispose(() => {
          globalStates.get(stateFactory)?.scope.stop();
          globalStates.delete(stateFactory);
        });
      });
    }

    return globalStates.get(stateFactory)!.state;
  }) as Fn;
}
