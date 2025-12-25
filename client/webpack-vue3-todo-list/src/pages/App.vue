<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
const name = "vue3";
const count = ref(0);
const changeCount = () => {
  count.value++;
};
</script>

<template>
  <div class="container">
    <h1>hello {{ name }}</h1>
    <button @click="changeCount">{{ count }}</button>
    <router-link to="/login">Login</router-link>
    <button @click="$router.push('/todo')">todo list</button>
    <router-view></router-view>
  </div>
</template>

<style scoped lang="less">
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
.container {
  h1 {
    color: skyblue;
  }
}
</style>
