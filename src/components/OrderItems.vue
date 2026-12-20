<script setup lang="ts">
import { AlertCircle, CheckCircle2, Clock3, Package } from 'lucide-vue-next'
import type { OrderItem } from '../types/order'
import { formatRubles } from '../utils/currency'

defineProps<{ items: OrderItem[] }>()
</script>

<template>
  <section class="panel items-panel">
    <div class="section-heading items-heading">
      <div>
        <div class="eyebrow">СОСТАВ ЗАЯВКИ</div>
        <h2>Товарные позиции</h2>
        <p class="section-subtitle">Сопоставление исходного запроса с предложением поставщика</p>
      </div>
      <span class="items-count">{{ items.length }} позиций</span>
    </div>

    <div class="desktop-table-wrap">
      <table class="items-table">
        <thead>
          <tr>
            <th class="number-col">№</th>
            <th class="product-col">Позиция</th>
            <th class="quantity-col">Количество</th>
            <th class="price-col">Цена</th>
            <th class="sum-col">Сумма</th>
            <th class="delivery-col">Отгрузка</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id" :class="{ 'pending-row': item.status === 'pending' }">
            <td class="row-number">{{ String(item.id).padStart(2, '0') }}</td>
            <td>
              <div class="product-names">
                <strong>{{ item.clientName }}</strong>
                <template v-if="item.status === 'matched'">
                  <span class="match-arrow">Предложение поставщика</span>
                  <span class="supplier-name">{{ item.supplierName }}</span>
                  <span class="sku">Арт. {{ item.supplierSku }}</span>
                </template>
                <div v-else class="pending-explanation">
                  <AlertCircle :size="14" />
                  Подходящий товар ещё не найден
                </div>
              </div>
            </td>
            <td class="quantity-cell">{{ item.quantity }} {{ item.unit }}</td>
            <td class="money-cell">{{ formatRubles(item.unitPriceKopecks) }}</td>
            <td class="money-cell total-cell">{{ formatRubles(item.lineTotalKopecks) }}</td>
            <td>
              <span v-if="item.shippingEta" class="eta"><Clock3 :size="13" />{{ item.shippingEta }}</span>
              <span v-else class="muted-dash">Уточняется</span>
              <span v-if="item.status === 'pending'" class="status-pill status-pending">Ожидает подбора</span>
              <span v-else class="status-pill status-matched"><CheckCircle2 :size="12" />Подобрано</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mobile-items">
      <article v-for="item in items" :key="item.id" class="mobile-item" :class="{ 'mobile-pending': item.status === 'pending' }">
        <div class="mobile-item-top">
          <span class="row-number">Позиция {{ String(item.id).padStart(2, '0') }}</span>
          <span v-if="item.status === 'matched'" class="status-pill status-matched"><CheckCircle2 :size="12" />Подобрано</span>
          <span v-else class="status-pill status-pending">Ожидает подбора</span>
        </div>
        <strong class="mobile-client-name">{{ item.clientName }}</strong>
        <template v-if="item.status === 'matched'">
          <div class="mobile-supplier">
            <span>Предложение поставщика</span>
            <strong>{{ item.supplierName }}</strong>
            <small>Арт. {{ item.supplierSku }}</small>
          </div>
          <div class="mobile-facts">
            <div><span>Количество</span><strong>{{ item.quantity }} {{ item.unit }}</strong></div>
            <div><span>Цена за единицу</span><strong>{{ formatRubles(item.unitPriceKopecks) }}</strong></div>
            <div><span>Сумма</span><strong class="mobile-total">{{ formatRubles(item.lineTotalKopecks) }}</strong></div>
          </div>
          <div class="mobile-delivery"><Clock3 :size="14" />{{ item.shippingEta }}</div>
        </template>
        <template v-else>
          <div class="pending-mobile-message">
            <Package :size="17" />
            <span>Подходящий товар ещё подбирается. Цена и срок отгрузки будут известны после подтверждения предложения.</span>
          </div>
          <div class="mobile-facts">
            <div><span>Количество</span><strong>{{ item.quantity }} {{ item.unit }}</strong></div>
            <div><span>Цена и сумма</span><strong>Будут рассчитаны позже</strong></div>
          </div>
        </template>
      </article>
    </div>

    <div class="table-footnote">
      <AlertCircle :size="15" />
      <span>Стоимость позиции №10 не включена в итог: товар ещё подбирается.</span>
    </div>
  </section>
</template>
