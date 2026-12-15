<script setup>
import { storeToRefs } from 'pinia';
import { RouterLink } from 'vue-router';
import { useTodosStore } from '@/stores/todos.js';

const { remainingCount } = storeToRefs(useTodosStore());
</script>

<template>
    <header>
        <h1>Ma liste de tâches</h1>
        <nav>
            <RouterLink :to="{ name: 'todos' }">Mes tâches</RouterLink> |
            <RouterLink :to="{ name: 'todo-create' }">Nouvelle tâche</RouterLink>
        </nav>
        <p>{{ remainingCount }} tâche(s) à faire</p>
    </header>
</template>
