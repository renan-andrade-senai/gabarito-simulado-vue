export interface Ordem {
  id: number
  veiculoId: number
  clienteId: number
  descricao: string
  status: 'Aguardando' | 'Em andamento' | 'Concluído'
  dataAbertura: string
}

// OrdemDetalhes estende Ordem adicionando os dados do veículo,
// evitando que cada componente precise fazer sua própria requisição.
export interface OrdemDetalhes extends Ordem {
  placa: string
  modelo: string
}