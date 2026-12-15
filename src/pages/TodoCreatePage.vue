<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useTodosStore } from '@/stores/todos.js';

const { addTodo } = useTodosStore();
const router = useRouter();

const form = ref({ title: "", description: "" });
const error = ref("");

async function onSubmit() {
    if (form.value.title.trim() === "") {
        error.value = "Le titre est obligatoire.";
        return;
    }

    await addTodo({ ...form.value, completed: false });
    router.push({ name: 'todos' });
}
</script>

<template>
    <h2>Nouvelle tâche</h2>

    <form @submit.prevent="onSubmit">
        <p>
            <label>Titre <input v-model="form.title" type="text"></label>
        </p>
        <p>
            <label>Description <textarea v-model="form.description"></textarea></label>
        </p>
        <p v-if="error">{{ error }}</p>
        <button type="submit">Ajouter</button>
    </form>
</template>
