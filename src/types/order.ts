export interface Payer {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  isFictional: boolean
  note: string
}

export interface OrderItem {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: 'matched' | 'pending'
}

export interface OrderData {
  number: string
  paymentStatus: 'unpaid' | 'paid'
  processedCount: number
  totalCount: number
  currency: 'RUB'
  totalKopecks: number
  payer: Payer
  invoice: {
    number: string
    filename: string
    url: string
    isTraining: boolean
    note: string
  }
  items: OrderItem[]
  processingNote: string
}

export type ScenarioId =
  | 'matching'
  | 'proposal'
  | 'invoice'
  | 'paid'
  | 'shipping'
  | 'shipped'

export interface Scenario {
  id: ScenarioId
  label: string
  stage: number
  payment: 'not-issued' | 'unpaid' | 'paid'
  title: string
  description: string
  action: string
  invoiceAvailable: boolean
}
