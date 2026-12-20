<script setup lang="ts">
import { Check, Copy, Mail, MapPin, ShieldCheck } from 'lucide-vue-next'
import { ref } from 'vue'
import type { Payer } from '../types/order'

defineProps<{ payer: Payer }>()

const copied = ref('')
async function copyValue(label: string, value: string) {
  try {
    await navigator.clipboard.writeText(value)
    copied.value = label
    window.setTimeout(() => { copied.value = '' }, 1800)
  } catch {
    copied.value = ''
  }
}
</script>

<template>
  <section class="panel customer-panel">
    <div class="section-heading">
      <div>
        <div class="eyebrow">ПЛАТЕЛЬЩИК</div>
        <h2>Реквизиты покупателя</h2>
      </div>
      <ShieldCheck :size="19" class="subtle-icon" />
    </div>
    <h3 class="company-name">{{ payer.name }}</h3>
    <div class="details-list">
      <div class="detail-line">
        <span>ИНН</span>
        <div><strong>{{ payer.inn }}</strong><button class="copy-button" @click="copyValue('inn', payer.inn)" :aria-label="'Скопировать ИНН'"><Check v-if="copied === 'inn'" :size="14" /><Copy v-else :size="14" /></button></div>
      </div>
      <div class="detail-line"><span>КПП</span><strong>{{ payer.kpp }}</strong></div>
      <div class="detail-line"><span>Адрес</span><strong class="detail-long"><MapPin :size="13" />{{ payer.address }}</strong></div>
      <div class="detail-line">
        <span>Email</span>
        <div><strong class="email-value"><Mail :size="13" />{{ payer.email }}</strong><button class="copy-button" @click="copyValue('email', payer.email)" aria-label="Скопировать email"><Check v-if="copied === 'email'" :size="14" /><Copy v-else :size="14" /></button></div>
      </div>
    </div>
    <p class="fictional-note">Учебные реквизиты. Данные вымышлены и не предназначены для реальных расчётов.</p>
    <span v-if="copied" class="copy-feedback">Скопировано</span>
  </section>
</template>
