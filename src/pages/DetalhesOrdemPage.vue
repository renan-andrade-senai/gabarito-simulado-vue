<template>
  <div>

    <div>
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Detalhes da Ordem #{{ ordem.id }}</h2>
        <RouterLink to="/ordens" class="btn btn-outline-secondary">
          Voltar
        </RouterLink>
      </div>

      <div class="row g-4">

        <!-- Card: Dados da Ordem -->
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-dark text-white">
              📋 Dados da Ordem
            </div>
            <div class="card-body">
              <p>Descrição: {{ ordem.descricao }}</p>
              <p class="d-flex align-items-center gap-2">
                Status:
                <!-- StatusBadge recebe o status via prop -->
                <StatusBadge :status="ordem.status" />
              </p>
              <p>
                Data de abertura:
                {{ formatarData(ordem.dataAbertura) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Card: Dados do Veículo -->
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-secondary text-white">
              🚗 Veículo
            </div>
            <div class="card-body">
              <p>Placa:  {{ veiculo.placa }}</p>
              <p>Modelo: {{ veiculo.modelo }}</p>
              <p>Ano:    {{ veiculo.ano }}</p>
            </div>
          </div>
        </div>

        <!-- Card: Dados do Cliente -->
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-secondary text-white">
              👤 Cliente
            </div>
            <div class="card-body">
              <p>Nome:     {{ cliente.nome }}</p>
              <p>Telefone: {{ cliente.telefone }}</p>
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getOrdemById, getVeiculoById, getClienteById } from '../services/api'
import StatusBadge from '../components/StatusBadge.vue'
import type { Ordem } from '../interfaces/Ordem'
import type Veiculo from '@/interfaces/Veiculo'
import type Cliente from '@/interfaces/Cliente'

const route = useRoute()

const ordem   = ref({} as Ordem)
const veiculo = ref({} as Veiculo)
const cliente = ref({} as Cliente)

async function buscarDadosOrdem() {
  // Obtém o id da rota acessada (ex.: /ordens/2 → id = "2")
  const id = route.params.id as string
  // Busca a ordem pelo id
  const resOrdem = await getOrdemById(id)
  ordem.value = resOrdem

  const resVeiculo = await getVeiculoById(ordem.value.veiculoId)
  const resCliente = await getClienteById(ordem.value.clienteId)

  veiculo.value = resVeiculo
  cliente.value = resCliente
}

onMounted(buscarDadosOrdem)

// Converte a data do formato AAAA-MM-DD para DD/MM/AAAA
function formatarData(data: string): string {
  if (!data) return ''
  const dataPartes = data.split('-')
  return `${dataPartes[2]}/${dataPartes[1]}/${dataPartes[0]}`
}
</script>