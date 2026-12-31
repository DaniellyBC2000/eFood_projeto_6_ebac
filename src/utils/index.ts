export function formatoPreco(preco = 0) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)
}

export function getPreco(preco: number | undefined | null) {
  if (preco !== null && preco !== undefined) {
    return formatoPreco(preco)
  }

  return 0
}

export function getDescricao(descricao: string) {
  if (descricao.length > 250) {
    return descricao.slice(0, 247) + '...'
  }
  return descricao
}

export function getDescricaoProduto(descricao: string) {
  if (descricao.length > 255) {
    return descricao.slice(0, 252) + '...'
  }
  return descricao
}