// note: problem: it recreates refs, funcs for each consumer
export const useUserStore = () => {
  const state = useState(
    "userStoreState",
    (): UserStoreState => ({
      user: {
        name: "",
        username: "",
        email: "",
      },

      usernames: [],
    })
  );

  const { user, usernames } = toRefs(state.value);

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
    // state,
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

interface UserStoreState {
  user: User;
  usernames: string[];
}
