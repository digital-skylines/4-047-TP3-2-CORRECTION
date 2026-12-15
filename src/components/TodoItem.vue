<script setup>
import { RouterLink } from 'vue-router';

defineProps(["todo"]);
const emit = defineEmits(["toggle"]);
</script>

<template>
    <li>
        <input type="checkbox" :checked="todo.completed" @change="emit('toggle', todo)">
        <RouterLink :to="{ name: 'todo-detail', params: { id: todo.id } }">{{ todo.title }}</RouterLink>
    </li>
</template>
