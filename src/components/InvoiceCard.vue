<script setup lang="ts">
import { Download, FileText, Info } from 'lucide-vue-next'
defineProps<{ invoiceNumber: string; total: string; paymentLabel: string }>()
const pdfUrl = `${import.meta.env.BASE_URL}materials/invoice-demo.pdf`

</script>

<template>
  <section class="panel invoice-panel">
    <div class="invoice-top">
      <div class="invoice-icon"><FileText :size="21" /></div>
      <span class="invoice-tag">PDF · Учебный</span>
    </div>
    <div class="eyebrow">ДОКУМЕНТ</div>
    <h2>Счёт на оплату</h2>
    <p class="invoice-number">{{ invoiceNumber }}</p>
    <div class="invoice-total">
      <span>Сумма по счёту</span>
      <strong>{{ total }}</strong>
    </div>
    <div class="payment-state">
      <span class="payment-dot" :class="{ 'is-paid': paymentLabel === 'Оплачено' }"></span>
      <span>{{ paymentLabel }}</span>
    </div>
    <a class="download-button" :href="pdfUrl" download="invoice-DEMO.pdf">
      <Download :size="17" />
      Скачать счёт PDF
    </a>
    <p class="invoice-disclaimer"><Info :size="14" />Документ демонстрационный и не предназначен для реальной оплаты.</p>
  </section>
</template>
