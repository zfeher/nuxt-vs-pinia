// note: problem: it recreates refs, funcs for each consumer
export const useCounterStore = () => {
  const state = useState("counterStoreState", () => ({
    count: 0,
  }));

  const doubleCount = computed(() => state.value.count * 2);

  function increment() {
    state.value.count++;
  }

  return {
    // state,
    count: toRef(state.value, "count"),
    doubleCount,
    increment,
  };
};
