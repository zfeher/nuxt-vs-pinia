// note: problem: it recreates refs, funcs for each consumer
// note: problem: to keep state prop naming integrity needed a helper
export const useCounterStore = () => {
  const count = useStateCounterStore("count", () => 0);

  const doubleCount = computed(() => count.value * 2);

  function increment() {
    count.value++;
  }

  return {
    count,
    doubleCount,
    increment,
  };
};

// todo: can be a helper
const useStateCounterStore = <T>(
  key: string,
  init?: () => T | Ref<T>
): Ref<T> => useState(`counterStore.${key}`, init);
