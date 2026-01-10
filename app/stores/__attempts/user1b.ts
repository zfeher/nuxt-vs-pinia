// note: problem: it recreates refs, funcs for each consumer
// note: problem: to keep state prop naming integrity needed a helper
export const useUserStore = () => {
  const user = useStateUserStore(
    "user",
    (): User => ({
      name: "",
      username: "",
      email: "",
    })
  );

  const usernames = useStateUserStore("usernames", (): string[] => []);

  const init = async () => {
    await fetchUsernames();
  };

  const reset = async () => {
    user.value = { name: "", username: "", email: "" };
    usernames.value = [];
    await fetchUsernames();
  };

  const fetchUsernames = async () => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    usernames.value = ["joska", "pista", "juci"];
  };

  const loadUser = async (username: string) => {
    await new Promise((resolve) => setTimeout(resolve, 250));

    if (username === "joska") {
      user.value = {
        name: "Joska",
        username: "joska",
        email: "joska@mail.com",
      };
    } else if (username === "pista") {
      user.value = {
        name: "Pista",
        username: "pista",
        email: "pista@mail.com",
      };
    } else if (username === "juci") {
      user.value = {
        name: "Juci",
        username: "juci",
        email: "juci@mail.com",
      };
    }
  };

  return {
    user,
    usernames,
    init,
    loadUser,
    reset,
  };
};

interface User {
  name: string;
  username: string;
  email: string;
}

// todo: can be a helper
const useStateUserStore = <T>(key: string, init?: () => T | Ref<T>): Ref<T> =>
  useState(`userStore.${key}`, init);
