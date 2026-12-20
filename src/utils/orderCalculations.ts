import type { OrderData } from '../types/order'

export function calculateMatchedTotal(order: OrderData): number {
  return order.items.reduce((sum, item) => {
    return item.status === 'matched' && item.lineTotalKopecks !== null
      ? sum + item.lineTotalKopecks
      : sum
  }, 0)
}

export function getMatchedCount(order: OrderData): number {
  return order.items.filter((item) => item.status === 'matched').length
}

export function getPendingCount(order: OrderData): number {
  return order.items.filter((item) => item.status === 'pending').length
}

export function validateOrderTotals(order: OrderData): boolean {
  return calculateMatchedTotal(order) === order.totalKopecks
}
