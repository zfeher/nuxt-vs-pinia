import { createGlobalStateSSR } from "~/composables/createGlobalStateSSR";
import type { AnyFn } from "~/types";

export const defineStore = <Fn extends AnyFn>(
  key: string,
  storeFactory: Fn
): Fn => {
  const factory = ((...args: any[]) => {
    const store = storeFactory(...args);
    // bind state props with useState counterparts
    Object.entries(store)
      .filter(([, value]) => isTrueRefOrReactive(value))
      .forEach(([propName, propValue]) => {
        const prop = useState(`__store_${key}.${propName}`, () => propValue);
        watchEffect(
          () => (store[propName].value = prop.value)
          // { flush: "sync" }
        );
      });

    return store;
  }) as Fn;

  return createGlobalStateSSR(factory);
};

const isTrueRefOrReactive = (value: unknown) => {
  return isTrueRef(value) || isReactive(value);
};

const isTrueRef = (value: unknown) => {
  return isRef(value) && !isComputed(value);
};

// note: computeds are either readonly refs (get) or refs (get/set)
const isComputed = (value: unknown) => {
  return isRef(value) && value.constructor.name === "ComputedRefImpl";
};
