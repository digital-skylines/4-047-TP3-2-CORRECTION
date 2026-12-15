<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <h2>Page introuvable</h2>
    <RouterLink :to="{ name: 'todos' }">Retour à l'accueil</RouterLink>
</template>
