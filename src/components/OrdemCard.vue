<template>
  <div class="card shadow-sm h-100">
    <div class="card-body d-flex flex-column">

      <!-- Cabeçalho: placa e modelo do veículo -->
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="card-title mb-0">
          {{ ordem.placa }} - {{ ordem.modelo }}
        </h5>
        <!-- StatusBadge recebe o status via prop e exibe o badge colorido -->
        <StatusBadge :status="ordem.status" />
      </div>

      <!-- Descrição do serviço -->
      <p class="card-text text-muted flex-grow-1">
        {{ ordem.descricao }}
      </p>

      <!-- Data de abertura formatada para o padrão brasileiro -->
      <p class="card-text">
        <small class="text-muted">
          Aberta em: {{ formatarData(ordem.dataAbertura) }}
        </small>
      </p>

      <!-- RouterLink navega para a página de detalhes da ordem -->
      <RouterLink
        :to="`/ordens/${props.ordem.id}`"
        class="btn btn-outline-dark btn-sm mt-auto"
      >
        Ver detalhes
      </RouterLink>

    </div>
  </div>
</template>

<script setup lang="ts">
import StatusBadge from './StatusBadge.vue'
import type { OrdemDetalhes } from '../interfaces/Ordem'

// Prop tipada — recebe a ordem já com placa e modelo do veículo incluídos
const props = defineProps<{
  ordem: OrdemDetalhes
}>()

// Converte a data do formato AAAA-MM-DD para DD/MM/AAAA
function formatarData(data: string): string {
  if (!data) return ''
  const dataPartes = data.split('-')
  return `${dataPartes[2]}/${dataPartes[1]}/${dataPartes[0]}`
}
</script>