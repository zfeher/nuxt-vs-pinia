import { defineStore } from "./util/defineStore";

export const useUserStore = defineStore("user", () => {
  const user = ref<User>({
    name: "",
    username: "",
    email: "",
  });

  const usernames = ref<string[]>([]);

  const init = async () => {
    await fetchUsernames();
  };

  const reset = async () => {
    user.value = { name: "", username: "", email: "" };
    usernames.value = [];
    await fetchUsernames();
  };

  const fetchUsernames = async () => {
    // note: would be $fetch. could be useFetch if extras worth it
    await new Promise((resolve) => setTimeout(resolve, 250));
    usernames.value = ["joska", "pista", "juci"];
  };

  const loadUser = async (username: string) => {
    // note: would be $fetch. could be useFetch if extras worth it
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
});

interface User {
  name: string;
  username: string;
  email: string;
}
