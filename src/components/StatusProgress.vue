<script setup lang="ts">
import { Check, Circle, FileText, PackageCheck, Search, Truck, Wallet } from 'lucide-vue-next'
import type { Scenario } from '../types/order'

defineProps<{ scenario: Scenario }>()

const stages = [
  { title: 'Заявка получена', caption: 'Зарегистрирована', icon: Check },
  { title: 'Подбор товаров', caption: 'Сопоставление позиций', icon: Search },
  { title: 'Предложение', caption: 'Состав и стоимость', icon: FileText },
  { title: 'Счёт и оплата', caption: 'Расчёты', icon: Wallet },
  { title: 'Комплектация', caption: 'Подготовка заказа', icon: PackageCheck },
  { title: 'Отгрузка', caption: 'Передача в доставку', icon: Truck },
]
</script>

<template>
  <section class="panel progress-panel">
    <div class="section-heading">
      <div>
        <div class="eyebrow">ХОД ЗАЯВКИ</div>
        <h2>Этапы обработки</h2>
      </div>
      <span class="progress-counter">{{ scenario.stage }} из 6</span>
    </div>

    <div class="progress-track" aria-label="Прогресс обработки заявки">
      <div
        v-for="(stage, index) in stages"
        :key="stage.title"
        class="progress-step"
        :class="{
          'is-complete': index < scenario.stage,
          'is-current': index === scenario.stage,
          'is-upcoming': index > scenario.stage,
        }"
      >
        <div class="step-marker">
          <component :is="index < scenario.stage ? Check : stage.icon" :size="17" :stroke-width="2.2" />
        </div>
        <div class="step-copy">
          <strong>{{ stage.title }}</strong>
          <span>{{ stage.caption }}</span>
        </div>
      </div>
    </div>

    <div class="progress-note">
      <span class="note-icon"><Circle :size="8" fill="currentColor" /></span>
      <div>
        <strong>{{ scenario.title }}</strong>
        <p>{{ scenario.description }}</p>
      </div>
    </div>
    <p class="next-action">{{ scenario.action }}</p>
  </section>
</template>
