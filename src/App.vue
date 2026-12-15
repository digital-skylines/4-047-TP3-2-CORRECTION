<script setup>
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import { useTodosStore } from '@/stores/todos.js';

const { fetchTodos } = useTodosStore();

onMounted(() => {
    fetchTodos();
});
</script>

<template>
    <AppHeader />
    <RouterView />
</template>
