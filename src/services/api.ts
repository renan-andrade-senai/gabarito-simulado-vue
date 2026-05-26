import axios from 'axios'
import type { Ordem } from '../interfaces/Ordem'

const api = axios.create({
  baseURL: 'http://localhost:3001'
})

// Retorna todas as ordens de serviço
export async function getOrdens() {
  const response = await api.get('/ordens')
  return response.data
}

// Retorna uma ordem de serviço pelo id
export async function getOrdemById(id: string | number) {
  const response = await api.get(`/ordens/${id}`)
  return response.data
}

// Retorna todos os veículos
export async function getVeiculos() {
  const response = await api.get('/veiculos')
  return response.data
}

// Retorna um veículo pelo id
export async function getVeiculoById(id: number) {
  const response = await api.get(`/veiculos/${id}`)
  return response.data
}

// Retorna um cliente pelo id
export async function getClienteById(id: number) {
  const response = await api.get(`/clientes/${id}`)
  return response.data
}

// Cadastra uma nova ordem de serviço.
// Omit<Ordem, 'id'> garante que o campo 'id' não seja enviado,
// pois ele é gerado automaticamente pelo json-server.
export async function postOrdem(ordem: Omit<Ordem, 'id'>) {
  await api.post<Ordem>('/ordens', ordem)
}