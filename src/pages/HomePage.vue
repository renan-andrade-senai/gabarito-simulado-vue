<template>
  <div>
    <h2 class="mb-4">Painel da Oficina</h2>

    <div class="row g-4">

      <!-- Card: Aguardando -->
      <div class="col-md-4">
        <div class="card text-center border-warning">
          <div class="card-body">
            <h5 class="card-title">{{ contarPorStatus('Aguardando') }}</h5>
            <h5 class="card-subtitle text-warning">⏳ Aguardando</h5>
          </div>
        </div>
      </div>

      <!-- Card: Em andamento -->
      <div class="col-md-4">
        <div class="card text-center border-primary">
          <div class="card-body">
            <h5 class="card-title">{{ contarPorStatus('Em andamento') }}</h5>
            <h5 class="card-subtitle text-primary">🔧 Em andamento</h5>
          </div>
        </div>
      </div>

      <!-- Card: Concluído -->
      <div class="col-md-4">
        <div class="card text-center border-success">
          <div class="card-body">
            <h5 class="card-title">{{ contarPorStatus('Concluído') }}</h5>
            <h5 class="card-subtitle text-success">✅ Concluído</h5>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrdens } from '../services/api'
import type { Ordem } from '../interfaces/Ordem'

const ordens = ref<Ordem[]>([])

// Busca todas as ordens ao montar a página e armazena em ordens.value
async function buscarOrdens() {
  const resposta = await getOrdens()
  ordens.value = resposta
}

onMounted(buscarOrdens)

// Filtra o array de ordens pelo status recebido e retorna a quantidade
function contarPorStatus(status: string): number {
  return ordens.value.filter(ordem => ordem.status === status).length
}
</script>