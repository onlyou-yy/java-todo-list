<script setup>
import { useAppStore } from "../store/index";
const appStore = useAppStore();
</script>

<template>
  <div class="container">
    <h1>Login {{ appStore.counter }} {{ appStore.doubleCounter }}</h1>
  </div>
</template>
