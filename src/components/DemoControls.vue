<script setup lang="ts">
import { SlidersHorizontal, X } from 'lucide-vue-next'
import { ref } from 'vue'
import type { Scenario, ScenarioId } from '../types/order'

defineProps<{ scenarios: Scenario[]; activeId: ScenarioId }>()
const emit = defineEmits<{ change: [id: ScenarioId] }>()
const open = ref(false)
</script>

<template>
  <div class="demo-wrap">
    <button class="demo-toggle" @click="open = !open">
      <SlidersHorizontal :size="15" />
      Режим демонстрации
      <span class="demo-live-dot"></span>
    </button>
    <div v-if="open" class="demo-popover">
      <div class="demo-popover-head">
        <div><strong>Сценарии заявки</strong><p>Переключите состояние, чтобы посмотреть изменения интерфейса.</p></div>
        <button class="icon-button" @click="open = false" aria-label="Закрыть"><X :size="17" /></button>
      </div>
      <button
        v-for="scenario in scenarios"
        :key="scenario.id"
        class="scenario-option"
        :class="{ selected: activeId === scenario.id }"
        @click="emit('change', scenario.id)"
      >
        <span>{{ scenario.label }}</span>
        <span v-if="activeId === scenario.id" class="selected-mark">Текущий</span>
      </button>
      <p class="demo-footnote">Демонстрационные переключения не изменяют исходные данные заявки.</p>
    </div>
  </div>
</template>
