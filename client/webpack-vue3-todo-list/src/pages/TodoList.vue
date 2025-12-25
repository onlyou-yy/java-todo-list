<script setup>
import { useAppStore } from "../store";
const appStore = useAppStore();
</script>

<template>
  <div class="container">
    <h1>Todo List</h1>
    <button @click="appStore.setCounter()">add counter</button>
  </div>
</template>
