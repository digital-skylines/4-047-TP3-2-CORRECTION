<script setup>
import { ref, computed } from 'vue';
import { storeToRefs } from 'pinia';
import TodoItem from '@/components/TodoItem.vue';
import { useTodosStore } from '@/stores/todos.js';

const todosStore = useTodosStore();
const { todos, loading, error } = storeToRefs(todosStore);
const { toggleTodo } = todosStore;

const filter = ref("all");

const filteredTodos = computed(() => {
    if (filter.value === "todo") return todos.value.filter((todo) => !todo.completed);
    if (filter.value === "done") return todos.value.filter((todo) => todo.completed);
    return todos.value;
});
</script>

<template>
    <h2>Mes tâches</h2>

    <div>
        <button @click="filter = 'all'">Toutes</button>
        <button @click="filter = 'todo'">À faire</button>
        <button @click="filter = 'done'">Terminées</button>
    </div>

    <p v-if="loading">Chargement…</p>
    <p v-else-if="error">{{ error }}</p>

    <ul v-else>
        <TodoItem v-for="todo in filteredTodos" :key="todo.id" :todo="todo" @toggle="toggleTodo" />
    </ul>
</template>
