<template>
  <span class="badge bg-primary">
    {{ status }}
  </span>
</template>

<script setup lang="ts">
// Prop tipada com TypeScript — aceita apenas os três status válidos do sistema
const props = defineProps<{
  status: 'Aguardando' | 'Em andamento' | 'Concluído'
}>()

</script>