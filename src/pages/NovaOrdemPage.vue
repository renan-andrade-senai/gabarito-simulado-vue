<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h2 class="mb-4">Nova Ordem de Serviço</h2>

      <!-- @submit.prevent impede o recarregamento da página ao submeter -->
      <form @submit.prevent="salvar">

        <!-- Campo: Veículo -->
        <div class="mb-3">
          <label class="form-label">Veículo</label>
          <select class="form-select" v-model="form.veiculoId" required>
            <option :value="0" disabled>Selecione um veículo</option>
            <option v-for="veiculo in veiculos" :key="veiculo.id" :value="veiculo.id">
              {{ veiculo.placa }} — {{ veiculo.modelo }}
            </option>
          </select>
        </div>

        <!-- Campo: Descrição -->
        <div class="mb-3">
          <label class="form-label">Descrição do serviço</label>
          <textarea class="form-control" rows="3" v-model="form.descricao" required></textarea>
        </div>

        <!-- Campo: Status -->
        <div class="mb-3">
          <label class="form-label">Status</label>
          <select class="form-select" v-model="form.status" required>
            <option value="" disabled>Selecione o status</option>
            <option>Aguardando</option>
            <option>Em andamento</option>
            <option>Concluído</option>
          </select>
        </div>

        <!-- Campo: Data de abertura -->
        <div class="mb-4">
          <label class="form-label">Data de abertura</label>
          <input type="date" class="form-control" v-model="form.dataAbertura" required/>
        </div>

        <!-- Botões de ação -->
        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-dark">Salvar</button>
          <RouterLink to="/ordens" class="btn btn-outline-secondary">
            Cancelar
          </RouterLink>
        </div>

      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getVeiculos, postOrdem } from '../services/api'
import type Veiculo from '../interfaces/Veiculo'
import type { Ordem } from '@/interfaces/Ordem'

const router = useRouter()

const veiculos = ref<Veiculo[]>([])

// Objeto reativo vinculado ao formulário via v-model
const form = ref({} as Ordem)

// Busca os veículos da API para popular o <select> de veículos
async function buscarVeiculo() {
  const resposta = await getVeiculos()
  veiculos.value = resposta
}

onMounted(buscarVeiculo)
  

async function salvar(): Promise<void> {
  // Busca o veículo selecionado para obter o clienteId correspondente,
  // já que o formulário não possui um campo de cliente separado
  const veiculoSelecionado = veiculos.value.find(
    v => v.id === form.value.veiculoId
  )

  if (!veiculoSelecionado) return

  // Monta o objeto da nova ordem com todos os campos obrigatórios
  form.value.clienteId = veiculoSelecionado.clienteId
  await postOrdem({
    veiculoId:    form.value.veiculoId,
    clienteId:    form.value.clienteId,
    descricao:    form.value.descricao,
    status:       form.value.status,
    dataAbertura: form.value.dataAbertura
  })

  // Redireciona para a listagem após salvar com sucesso
  router.push('/ordens')
}
</script>