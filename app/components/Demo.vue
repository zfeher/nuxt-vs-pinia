<template>
  <div>
    <h1>Nuxt 3 vs Pinia!</h1>

    <div>
      <h2>Counter</h2>
      <p>count: {{ count }}</p>
      <p>double count: {{ doubleCount }}</p>
      <button @click="increment">Increment</button>
    </div>

    <div>
      <h2>Usernames</h2>

      <button
        v-for="username in usernames"
        :key="username"
        type="button"
        @click="loadUser(username)"
      >
        {{ username }}
      </button>
    </div>

    <div>
      <h2>User</h2>
      <p>name: {{ user.name }}</p>
      <p>email: {{ user.email }}</p>

      <button type="button" @click="resetUserStore">Reset</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from "~/stores/counter";
import { useUserStore } from "~/stores/user";

const { count, doubleCount, increment } = useCounterStore();

const {
  user,
  usernames,
  init: initUserStore,
  loadUser,
  reset: resetUserStore,
} = useUserStore();

await callOnce("initUserStore", () => initUserStore());

// const { payload } = useNuxtApp();
// console.log("@@@@@@ payload:", payload);
</script>
