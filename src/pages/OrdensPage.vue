<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Ordens de Serviço</h2>
      <!-- RouterLink navega para o cadastro sem recarregar a página -->
      <RouterLink to="/ordens/nova" class="btn btn-dark">
        + Nova Ordem
      </RouterLink>
    </div>

    <!-- Renderiza um OrdemCard para cada ordem do array.
         A prop :key garante que o Vue atualize cada card corretamente -->
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div class="col" v-for="ordem in ordens" :key="ordem.id">
        <!-- Passa a ordem (com placa e modelo) via prop -->
        <OrdemCard :ordem="ordem" />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrdens, getVeiculos } from '../services/api'
import OrdemCard from '../components/OrdemCard.vue'
import type { Ordem, OrdemDetalhes } from '../interfaces/Ordem'
import type Veiculo from '@/interfaces/Veiculo'

const ordens = ref<OrdemDetalhes[]>([])

async function buscarOrdemEVeiculos() {
    const resOrdens = await getOrdens()
    const resVeiculos = await getVeiculos()

    const listaOrdens: Ordem[] = resOrdens
    const listaVeiculos: Veiculo[] = resVeiculos
    
    for (let i = 0; i < listaOrdens.length; i++) {
      const ordem = listaOrdens[i]
      const veiculo = listaVeiculos.find(v => v.id == ordem?.veiculoId)
      const ordemDetalhes = {...ordem, placa: veiculo?.placa, modelo: veiculo?.modelo} as OrdemDetalhes
      ordens.value.push(ordemDetalhes)
    }
}

onMounted(buscarOrdemEVeiculos)
</script>