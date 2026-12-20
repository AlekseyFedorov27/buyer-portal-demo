<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ArrowDownRight, ArrowUpRight, BadgeCheck, Building2, ChevronRight, CircleHelp, ClipboardList, PackageCheck } from 'lucide-vue-next'
import orderData from './data/order.json'
import type { OrderData, ScenarioId } from './types/order'
import { scenarios } from './data/scenarios'
import { calculateMatchedTotal, getMatchedCount, getPendingCount, validateOrderTotals } from './utils/orderCalculations'
import { formatRubles } from './utils/currency'
import StatusProgress from './components/StatusProgress.vue'
import OrderItems from './components/OrderItems.vue'
import CustomerDetails from './components/CustomerDetails.vue'
import InvoiceCard from './components/InvoiceCard.vue'
import DemoControls from './components/DemoControls.vue'

const order = orderData as OrderData
const activeScenarioId = ref<ScenarioId>('matching')
const activeScenario = computed(() => scenarios.find((item) => item.id === activeScenarioId.value) ?? scenarios[0])
const matchedCount = computed(() => getMatchedCount(order))
const pendingCount = computed(() => getPendingCount(order))
const calculatedTotal = computed(() => calculateMatchedTotal(order))
const totalIsValid = computed(() => validateOrderTotals(order))
const progressPercent = computed(() => Math.round((matchedCount.value / order.totalCount) * 100))
const paymentLabel = computed(() => activeScenario.value.payment === 'paid' ? 'Оплачено' : 'Не оплачено')

watch(activeScenarioId, () => window.scrollTo({ top: 0, behavior: 'smooth' }))
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#" aria-label="На главную">
          <span class="brand-mark"><span></span><span></span><span></span></span>
          <span class="brand-name">СНАБ<span>КОМПЛЕКТ</span></span>
        </a>
        <div class="topbar-right">
          <span class="portal-label"><Building2 :size="15" /> Кабинет покупателя</span>
          <span class="training-label"><span></span> ДЕМО-РЕЖИМ</span>
        </div>
      </div>
    </header>

    <main class="page-container">
      <div class="breadcrumb"><span>Главная</span><ChevronRight :size="13" /><strong>Заявка №{{ order.number }}</strong></div>

      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">ВАША ЗАЯВКА</div>
          <h1>Заявка №{{ order.number }}</h1>
          <p>Информация о подборе товаров, стоимости и дальнейших действиях.</p>
          <div class="hero-meta">
            <span><ClipboardList :size="15" /> {{ order.totalCount }} товарных позиций</span>
            <span class="meta-separator"></span>
            <span><BadgeCheck :size="15" /> {{ matchedCount }} подобрано</span>
          </div>
        </div>
        <div class="hero-status">
          <span class="status-label">ТЕКУЩИЙ СТАТУС</span>
          <span class="hero-status-pill"><span></span>{{ activeScenario.title }}</span>
          <span class="status-detail">Обновление в демонстрационном режиме</span>
        </div>
      </section>

      <div class="overview-grid">
        <section class="panel metric-card">
          <div class="metric-head"><span>Подобрано позиций</span><span class="metric-icon blue"><PackageCheck :size="18" /></span></div>
          <div class="metric-value">{{ matchedCount }} <small>/ {{ order.totalCount }}</small></div>
          <div class="mini-progress"><span :style="{ width: `${progressPercent}%` }"></span></div>
          <div class="metric-foot"><span>{{ progressPercent }}% заявки обработано</span><span>{{ pendingCount }} ожидает</span></div>
        </section>
        <section class="panel metric-card">
          <div class="metric-head"><span>Предварительная стоимость</span><span class="metric-icon green"><ArrowDownRight :size="18" /></span></div>
          <div class="metric-value metric-money">{{ formatRubles(calculatedTotal) }}</div>
          <div class="metric-foot"><span>По {{ matchedCount }} подобранным позициям</span><span class="metric-info"><CircleHelp :size="13" /> Без позиции №10</span></div>
        </section>
        <section class="panel metric-card">
          <div class="metric-head"><span>Статус оплаты</span><span class="metric-icon amber"><ArrowUpRight :size="18" /></span></div>
          <div class="metric-value payment-metric">{{ paymentLabel }}</div>
          <div class="metric-foot"><span>Счёт {{ order.invoice.number }}</span><span class="payment-unpaid">{{ activeScenario.payment === 'paid' ? 'Завершено' : 'Ожидается' }}</span></div>
        </section>
      </div>

      <div class="main-grid">
        <div class="main-column">
          <StatusProgress :scenario="activeScenario" />
          <OrderItems :items="order.items" />
        </div>
        <aside class="side-column">
          <InvoiceCard :invoice-number="order.invoice.number" :total="formatRubles(order.totalKopecks)" :payment-label="activeScenario.payment === 'paid' ? 'Оплачено' : 'Не оплачено'" />
          <section class="panel total-panel">
            <div class="eyebrow">РАСЧЁТ ЗАЯВКИ</div>
            <h2>Стоимость заказа</h2>
            <div class="total-line"><span>Подобрано товаров</span><strong>{{ matchedCount }} поз.</strong></div>
            <div class="total-line"><span>Ожидает подбора</span><strong class="pending-text">{{ pendingCount }} поз.</strong></div>
            <div class="total-divider"></div>
            <div class="grand-total-label">Итого по подобранным позициям</div>
            <div class="grand-total">{{ formatRubles(calculatedTotal) }}</div>
            <div class="total-alert"><span class="alert-dot"></span><p>Сумма предварительная. Стоимость позиции №10 не включена и будет добавлена после подбора товара.</p></div>
            <div v-if="!totalIsValid" class="validation-error">Ошибка проверки суммы: расчёт не совпадает с исходными данными.</div>
            <div v-else class="validation-ok"><BadgeCheck :size="14" /> Сумма проверена по учебным данным</div>
          </section>
          <CustomerDetails :payer="order.payer" />
        </aside>
      </div>

      <section class="help-strip">
        <div class="help-icon"><CircleHelp :size="19" /></div>
        <div><strong>Остались вопросы по заявке?</strong><p>Свяжитесь с менеджером по адресу {{ order.payer.email }} или дождитесь обновления статуса.</p></div>
        <a :href="`mailto:${order.payer.email}`">Написать <ChevronRight :size="15" /></a>
      </section>

      <footer class="footer">
        <div class="footer-brand">СНАБКОМПЛЕКТ <span>·</span> Кабинет покупателя</div>
        <div>Демонстрационный прототип · Все данные вымышлены</div>
      </footer>
    </main>

    <DemoControls :scenarios="scenarios" :active-id="activeScenarioId" @change="activeScenarioId = $event" />
  </div>
</template>
