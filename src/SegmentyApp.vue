<script setup>
import { computed, reactive, ref } from 'vue'
import canalEvening from './assets/canal-evening.jpg'
import windowCoffee from './assets/window-coffee.jpg'
import {
  baseSkills,
  customerFamilies,
  marketSegments,
  researchSteps,
} from './segments-data.js'

const menuOpen = ref(false)
const sent = ref(false)
const copied = ref(false)
const familyFilter = ref('все')
const activeSegment = ref('mice')

const event = {
  city: 'Санкт-Петербург',
  place: 'Квартира у Фонтанки',
  seats: '10 мест',
  duration: '3,5 часа',
  timeLabel: 'Вечер, около 19:00',
  phoneDisplay: '8 921 483-51-60',
  phoneHref: 'tel:+79214835160',
  telegramHint: 'или пришлите «+» в группу в Telegram',
}

const form = reactive({
  name: '',
  role: 'event-менеджер',
  contact: '',
  note: '',
})

const mapUrl = 'https://rusprus.github.io/dasha/segments.html'

const stats = [
  { value: '373,5 млрд ₽', label: 'событийная индустрия РФ, 2025' },
  { value: '50,5 тыс.', label: 'браков в Петербурге за 2026' },
  { value: '20 тыс. ₽', label: 'средняя сумма на человека, корпоратив СПб' },
  { value: '−30%', label: 'заявки на корпоративы в СПб, декабрь 2025' },
]

const visibleSegments = computed(() => {
  if (familyFilter.value === 'все') return marketSegments
  return marketSegments.filter((item) => item.family === familyFilter.value)
})

const currentSegment = computed(() => {
  return (
    marketSegments.find((item) => item.id === activeSegment.value) ||
    marketSegments[0]
  )
})

const draftMessage = computed(() => {
  return [
    'Заявка на сбор у Фонтанки: карта сегментов',
    `Имя: ${form.name}`,
    `Роль: ${form.role}`,
    `Контакт: ${form.contact}`,
    form.note ? `Комментарий: ${form.note}` : '',
  ]
    .filter(Boolean)
    .join('\n')
})

function closeMenu() {
  menuOpen.value = false
}

function setFamily(next) {
  familyFilter.value = next
  const stillVisible = visibleSegments.value.some(
    (item) => item.id === activeSegment.value,
  )
  if (!stillVisible && visibleSegments.value[0]) {
    activeSegment.value = visibleSegments.value[0].id
  }
}

async function submitForm() {
  sent.value = true
  copied.value = false
  try {
    await navigator.clipboard.writeText(draftMessage.value)
    copied.value = true
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="#top" @click="closeMenu">Сбор у Фонтанки</a>
      <button class="menu-btn" type="button" @click="menuOpen = !menuOpen">
        {{ menuOpen ? 'Закрыть' : 'Меню' }}
      </button>
      <nav class="nav" :class="{ open: menuOpen }">
        <a href="#families" @click="closeMenu">Типы</a>
        <a href="#segments" @click="closeMenu">Сегменты</a>
        <a href="#research" @click="closeMenu">Исследование</a>
        <a href="#place" @click="closeMenu">Место</a>
        <a class="btn" href="#signup" @click="closeMenu">Записаться</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <img
        class="hero-photo"
        :src="windowCoffee"
        alt="Вид из окна квартиры на Фонтанку и петербургские дома"
      />
      <div class="wrap hero-copy">
        <div class="eyebrow">{{ event.city }} · {{ event.place }}</div>
        <h1>Кому продавать событие в Петербурге</h1>
        <p>
          На сборе у Фонтанки разбираем карту сегментов: кто платит, где есть
          деньги, какая боль у заказчика и какие компетенции нужны, чтобы её
          закрыть. Гость праздника и плательщик часто разные люди.
        </p>
        <div class="hero-actions">
          <a class="btn" href="#signup">Занять место</a>
          <a class="btn btn-ghost" href="#segments">Смотреть сегменты</a>
        </div>
        <div class="meta-row">
          <span class="chip">{{ event.timeLabel }}</span>
          <span class="chip">{{ event.seats }}</span>
          <span class="chip">{{ event.duration }}</span>
        </div>
      </div>
    </section>

    <section id="read">
      <div class="wrap">
        <p class="section-kicker">Как читать карту</p>
        <h2>Сначала плательщик, потом формат</h2>
        <p class="lead">
          Сегмент — группа заказчиков с похожей задачей и похожим способом
          платить. Цифры ниже — открытые ориентиры 2025–2026 годов с карты
          Дарьи. Их нужно проверить своими интервью.
        </p>
        <div class="stat-row">
          <div v-for="item in stats" :key="item.label" class="fact">
            <strong>{{ item.value }}</strong>
            {{ item.label }}
          </div>
        </div>
        <p class="chart-note">
          Источники: ВНИЦ R&amp;C, Росбалт / ЗАГС, Деловой Петербург. Объём
          373,5 млрд ₽ — вся событийная индустрия России, не только агентства.
          Полная карта:
          <a :href="mapUrl" target="_blank" rel="noreferrer">сегменты ивента в Петербурге</a>.
        </p>
      </div>
    </section>

    <section id="families">
      <div class="wrap">
        <p class="section-kicker">Три типа заказчиков</p>
        <h2>У каждого типа свой страх и свой способ покупки</h2>
        <p class="lead">
          B2B платит из бюджета компании. B2C — из семейных денег. B2G — из
          бюджета города, округа или учреждения.
        </p>
        <table class="program">
          <thead>
            <tr>
              <th>Тип</th>
              <th>Кто платит</th>
              <th>Как покупает</th>
              <th>Главный страх</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in customerFamilies" :key="item.id">
              <td>{{ item.id }}</td>
              <td>{{ item.payer }}</td>
              <td>{{ item.buy }}</td>
              <td>{{ item.fear }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="case" id="segments">
      <div class="wrap">
        <p class="section-kicker">Платёжеспособность для небольшой команды</p>
        <h2>Одиннадцать направлений и рабочая шкала 1–5</h2>
        <p class="lead">
          Шкала показывает удобство сегмента для новой небольшой команды в
          Петербурге: есть ли деньги, готов ли заказчик платить организатору,
          можно ли зайти без огромной кассы. Это рабочая гипотеза, не
          официальный рейтинг рынка.
        </p>

        <div class="family-filters" role="tablist" aria-label="Фильтр типов заказчиков">
          <button
            v-for="item in ['все', 'B2B', 'B2C', 'B2G']"
            :key="item"
            class="family-pill"
            :class="{ active: familyFilter === item }"
            type="button"
            @click="setFamily(item)"
          >
            {{ item }}
          </button>
        </div>

        <div class="chart" aria-label="Карта сегментов ивента в Петербурге">
          <button
            v-for="item in visibleSegments"
            :key="item.id"
            class="bar-row"
            :class="{ active: item.id === activeSegment }"
            type="button"
            @click="activeSegment = item.id"
          >
            <span class="bar-name">{{ item.name }}</span>
            <span class="bar-track">
              <span
                class="bar-fill"
                :style="{ width: item.payScore * 20 + '%' }"
              />
            </span>
            <span class="bar-fit">{{ item.payScore }} · {{ item.pay }}</span>
          </button>
        </div>

        <article class="segment-detail">
          <p class="section-kicker">
            {{ currentSegment.family }} · платят: {{ currentSegment.pay }}
          </p>
          <h3>{{ currentSegment.name }}</h3>
          <p>{{ currentSegment.evidence }}</p>
          <div class="detail-grid">
            <div>
              <strong>Кто платит</strong>
              <p>{{ currentSegment.buyer }}</p>
            </div>
            <div>
              <strong>Кто на празднике</strong>
              <p>{{ currentSegment.guest }}</p>
            </div>
            <div>
              <strong>Порог входа</strong>
              <p>{{ currentSegment.entry }}</p>
            </div>
            <div>
              <strong>Ориентир бюджета</strong>
              <p>{{ currentSegment.budget }}</p>
            </div>
            <div>
              <strong>Боль заказчика</strong>
              <p>{{ currentSegment.buyerPain }}</p>
            </div>
            <div>
              <strong>Боль организатора</strong>
              <p>{{ currentSegment.orgPain }}</p>
            </div>
          </div>
          <div class="detail-lists">
            <div>
              <strong>Какие компетенции нужны</strong>
              <ul>
                <li v-for="skill in currentSegment.skills" :key="skill">
                  {{ skill }}
                </li>
              </ul>
            </div>
            <div>
              <strong>Вопросы для исследования</strong>
              <ul>
                <li v-for="question in currentSegment.questions" :key="question">
                  {{ question }}
                </li>
              </ul>
            </div>
          </div>
          <p class="chart-note">Где проверять: {{ currentSegment.where }}</p>
        </article>
      </div>
    </section>

    <section id="skills">
      <div class="wrap">
        <p class="section-kicker">База команды</p>
        <h2>Что уметь в любом сегменте</h2>
        <p class="lead">
          Специализация меняется, база одна. Без неё даже платёжеспособный
          сегмент не получится продать повторно.
        </p>
        <table class="program">
          <thead>
            <tr>
              <th>Компетенция</th>
              <th>Зачем заказчику</th>
              <th>Как проверить у себя</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in baseSkills" :key="item.name">
              <td>{{ item.name }}</td>
              <td>{{ item.why }}</td>
              <td>{{ item.check }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="research">
      <div class="wrap">
        <p class="section-kicker">Как работаем на сборе</p>
        <h2>Стол, разговоры, выбор</h2>
        <p class="lead">
          Маркетинговое исследование здесь — проверка гипотез о заказчике.
          Сначала стол, потом живые разговоры. Решение принимают слова тех, кто
          платит.
        </p>
        <div class="steps">
          <article class="step">
            <b>01</b>
            <div>
              <strong>Стол</strong>
              <p>Прайсы, закупки, отзывы, сезонность. Задача — понять вилку денег и кто уже продаёт.</p>
            </div>
          </article>
          <article class="step">
            <b>02</b>
            <div>
              <strong>Разговоры</strong>
              <p>8–12 заказчиков одного сегмента. Спрашивать про прошлый праздник, а не «купили бы вы».</p>
            </div>
          </article>
          <article class="step">
            <b>03</b>
            <div>
              <strong>Выбор</strong>
              <p>Оставить сегмент, где боль повторяется, деньги есть, а команда уже умеет закрыть риск.</p>
            </div>
          </article>
        </div>
        <div class="folder">
          <article v-for="(item, index) in researchSteps" :key="item">
            <span>0{{ index + 1 }}</span>
            {{ item }}
          </article>
        </div>
        <p class="chart-note">
          Нет открытой официальной нарезки «сколько Петербург тратит на детские
          праздники» или «средний чек юбилея». Эти клетки закрываются только
          своими интервью и сбором прайсов.
        </p>
      </div>
    </section>

    <section id="place">
      <div class="wrap split">
        <div>
          <p class="section-kicker">Где встречаемся</p>
          <h2>Сбор у Фонтанки</h2>
          <p class="lead">
            Десять человек, один стол, один экран. Разбираем карту сегментов и
            выбираем, кому команда продаёт событие. Пауза — у окна, с видом на
            реку.
          </p>
        </div>
        <img
          class="place-photo"
          :src="windowCoffee"
          alt="Вид из окна на Фонтанку и петербургские дома"
        />
      </div>
    </section>

    <section
      class="signup"
      id="signup"
      :style="{
        backgroundImage: `linear-gradient(180deg, rgba(243, 234, 220, 0.2), rgba(243, 234, 220, 0.92)), url('${canalEvening}')`,
      }"
    >
      <div class="wrap split">
        <div>
          <p class="section-kicker">Запись</p>
          <h2>Десять мест у окна</h2>
          <p class="lead">
            Можно прийти со своим форматом событий. На сборе смотрим, какой
            сегмент стоит взять первым и какой оставить запасным на 90 дней.
          </p>
          <div class="contact-ways">
            <a class="btn" :href="event.phoneHref">Позвонить {{ event.phoneDisplay }}</a>
            <p class="form-note">{{ event.telegramHint }}</p>
          </div>
        </div>

        <form class="form" @submit.prevent="submitForm">
          <label>
            Имя
            <input v-model="form.name" name="name" required autocomplete="name" />
          </label>
          <label>
            Роль
            <select v-model="form.role" name="role">
              <option>event-менеджер</option>
              <option>ведущий</option>
              <option>площадка / подрядчик</option>
              <option>другое</option>
            </select>
          </label>
          <label>
            Контакт
            <input
              v-model="form.contact"
              name="contact"
              required
              placeholder="Telegram, телефон или почта"
            />
          </label>
          <label>
            Комментарий
            <textarea
              v-model="form.note"
              name="note"
              rows="3"
              placeholder="Можно коротко описать свой формат событий"
            />
          </label>
          <button class="btn" type="submit">Собрать заявку</button>
          <p v-if="sent" class="success">
            Заявка собрана.
            <template v-if="copied"> Текст скопирован.</template>
            Позвоните
            <a :href="event.phoneHref">{{ event.phoneDisplay }}</a>
            {{ event.telegramHint }}.
          </p>
          <pre v-if="sent" class="form-note">{{ draftMessage }}</pre>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      Сбор у Фонтанки · {{ event.city }} ·
      <a :href="event.phoneHref">{{ event.phoneDisplay }}</a>
      · {{ event.telegramHint }}
      ·
      <a href="../sbor/">Страница сбора</a>
      ·
      <a href="../">Вариант про аудиторию</a>
    </div>
  </footer>
</template>
