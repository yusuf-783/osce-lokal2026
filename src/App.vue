<script setup>
const message = "Hello World dari Vue 3!!"
import Hellovue from "./components/Hellovue.vue";
</script>

<template>
  <h1>{{ message }}</h1>
  <Hellovue />

  <div>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link>
    </nav>

    <hr />

    <!-- Di sinilah page sesuai route akan ditampilkan -->
    <router-view />
  </div>
</template>

<style scoped>
h1 {
  color: #42b983;
  text-align: center;
}
</style>
