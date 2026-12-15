<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/services/api.js';
import { useTodosStore } from '@/stores/todos.js';

const props = defineProps(["id"]);
const { removeTodo, updateTodo } = useTodosStore();
const router = useRouter();

const todo = ref(null);
const loading = ref(false);
const error = ref("");

const isEditing = ref(false);
const form = ref({ title: "", description: "" });

async function fetchTodo() {
    loading.value = true;

    try {
        const response = await api.get(`/todos/${props.id}`);
        todo.value = response.data;
    } catch (err) {
        error.value = "Cette tâche n'existe pas.";
    } finally {
        loading.value = false;
    }
}

async function onRemove() {
    await removeTodo(props.id);
    router.push({ name: 'todos' });
}

function onEdit() {
    form.value = { title: todo.value.title, description: todo.value.description };
    isEditing.value = true;
}

async function onSave() {
    todo.value = await updateTodo(props.id, form.value);
    isEditing.value = false;
}

onMounted(() => {
    fetchTodo();
});
</script>

<template>
    <p v-if="loading">Chargement…</p>
    <p v-else-if="error">{{ error }}</p>

    <div v-else-if="todo">
        <form v-if="isEditing" @submit.prevent="onSave">
            <p>
                <label>Titre <input v-model="form.title" type="text"></label>
            </p>
            <p>
                <label>Description <textarea v-model="form.description"></textarea></label>
            </p>
            <button type="submit">Enregistrer</button>
        </form>

        <div v-else>
            <h2>{{ todo.title }}</h2>
            <p>{{ todo.description }}</p>
            <p>{{ todo.completed ? "Terminée" : "À faire" }}</p>
            <button @click="onEdit">Modifier</button>
            <button @click="onRemove">Supprimer</button>
        </div>
    </div>
</template>
