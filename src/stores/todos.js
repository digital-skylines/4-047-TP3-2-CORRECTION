import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import api from '@/services/api.js';

export const useTodosStore = defineStore('todos', () => {
    // States
    const todos = ref([]);
    const loading = ref(false);
    const error = ref("");

    // Getters
    const remainingCount = computed(() => todos.value.filter((todo) => !todo.completed).length);

    // Actions
    async function fetchTodos() {
        loading.value = true;
        error.value = "";

        try {
            const response = await api.get('/todos');
            todos.value = response.data;
        } catch (err) {
            error.value = "Impossible de charger les tâches.";
        } finally {
            loading.value = false;
        }
    }

    async function toggleTodo(todo) {
        await api.patch(`/todos/${todo.id}`, { completed: !todo.completed });
        todo.completed = !todo.completed;
    }

    async function addTodo(todo) {
        const response = await api.post('/todos', todo);
        todos.value.push(response.data);
    }

    async function updateTodo(id, changes) {
        const response = await api.patch(`/todos/${id}`, changes);
        const todo = todos.value.find((item) => item.id === id);

        if (todo) {
            Object.assign(todo, response.data);
        }

        return response.data;
    }

    async function removeTodo(id) {
        await api.delete(`/todos/${id}`);
        todos.value = todos.value.filter((todo) => todo.id !== id);
    }

    return { todos, loading, error, remainingCount, fetchTodos, toggleTodo, addTodo, updateTodo, removeTodo };
});
