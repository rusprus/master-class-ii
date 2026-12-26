<script setup>
import { computed, reactive, ref } from 'vue'
import canalEvening from './assets/canal-evening.jpg'
import roofs from './assets/roofs.jpg'
import room from './assets/room.jpg'
import windowCoffee from './assets/window-coffee.jpg'
import dashaProfile from './assets/dasha/profile.webp'
import dashaHost from './assets/dasha/blazer-notebook.webp'
import newyearYard from './assets/dasha/newyear-yard.webp'
import unityHost from './assets/dasha/unity-host.webp'

const menuOpen = ref(false)
const sent = ref(false)
const copied = ref(false)
const activeSegment = ref('district')
const activeLesson = ref(0)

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

const offerUrl = 'https://rusprus.github.io/dasha/offer.html'
const portfolioUrl = 'https://rusprus.github.io/dasha/'

const segments = [
  {
    id: 'district',
    name: 'Район, дом культуры, молодёжный центр',
    fit: 'сильная опора',
    width: 100,
    why: 'В открытых кейсах есть 9 Мая на 9 часов и площадки «Народное единство». В портфолио прямо названы культурные и профилактические программы.',
  },
  {
    id: 'yards',
    name: 'Дворы и серия площадок',
    fit: 'сильная опора',
    width: 92,
    why: 'Шесть праздников за два дня: команда и оборудование переезжали между точками, тайминг держался.',
  },
  {
    id: 'city',
    name: 'Городская новогодняя площадка',
    fit: 'сильная опора',
    width: 96,
    why: 'Сестрорецк: ждали 100–150 человек, пришло больше 500. Программа прошла без давки.',
  },
  {
    id: 'agency',
    name: 'Агентство или подрядчик',
    fit: 'проверить на встрече',
    width: 58,
    why: 'Дарья берёт событие целиком: концепция, подрядчики, смета, площадка. Такой исполнитель нужен тем, кто собирает сезон.',
  },
  {
    id: 'corp',
    name: 'Корпоративный зимний праздник',
    fit: 'уточнить у Дарьи',
    width: 34,
    why: 'В открытых кейсах этого формата нет. Сегмент оставляем как гипотезу, пока Дарья не подтвердит.',
  },
]

const lesson = [
  {
    title: 'Кому говорим',
    text: 'Сначала выбираем одного заказчика. Район, двор и агентство слышат разные задачи.',
  },
  {
    title: 'Какую задачу называем',
    text: 'Заказчику нужна площадка, которая держит несколько поколений и сохраняет тайминг.',
  },
  {
    title: 'Чем доказываем',
    text: 'Берём цифры с её площадок: 500+ человек, 9 часов без сбоев, 6 дворов за два дня.',
  },
  {
    title: 'Какой следующий шаг',
    text: 'На текущей странице шаг уже есть: дата, город, формат. После выбора аудитории эта фраза станет точнее.',
  },
]

const funnel = [
  { step: '01', name: 'Заявка', text: 'Человек пишет дату, город и задачу.' },
  { step: '02', name: 'Бриф', text: 'Аудитория, число площадок, время, бюджет.' },
  { step: '03', name: 'Концепция и смета', text: 'Формат, механики, программа, план работ.' },
  { step: '04', name: 'Подготовка', text: 'Подрядчики, артисты, команда под площадку.' },
  { step: '05', name: 'День события', text: 'Логистика, тайминг, форс-мажоры на месте.' },
]

const proof = [
  { value: '500+', label: 'человек на площадке в Сестрорецке' },
  { value: '9 ч', label: 'программа 9 Мая без сбоев' },
  { value: '6', label: 'дворовых праздников за два дня' },
]

const currentSegment = computed(() => segments.find((item) => item.id === activeSegment.value))

const draftMessage = computed(() => {
  return [
    'Заявка на сбор у Фонтанки',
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
        <a href="#place" @click="closeMenu">Место</a>
        <a href="#dasha" @click="closeMenu">Дарья</a>
        <a href="#segments" @click="closeMenu">Сегменты</a>
        <a href="#sales" @click="closeMenu">Урок продаж</a>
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
        <h1>Сбор у Фонтанки</h1>
        <p>
          Домашний сбор для своих из event. В квартире у Фонтанки вместе с
          Дарьей Драгун определяем, кому продавать событие. Агенты собирают
          исследование, зал проверяет сегменты.
        </p>
        <div class="hero-actions">
          <a class="btn" href="#signup">Занять место</a>
          <a class="btn btn-ghost" href="#place">Смотреть квартиру</a>
          <a class="btn btn-ghost" href="../segmenty/">Карта сегментов</a>
        </div>
        <div class="meta-row">
          <span class="chip">{{ event.timeLabel }}</span>
          <span class="chip">{{ event.seats }}</span>
          <span class="chip">{{ event.duration }}</span>
        </div>
      </div>
    </section>

    <section id="place">
      <div class="wrap split">
        <div>
          <p class="section-kicker">Место</p>
          <h2>Квартира с высокими окнами</h2>
          <p class="lead">
            Десять человек, деревянные окна, Фонтанка под стеклом. Работаем за
            одним столом и одним экраном. Пауза — у окна, с видом на реку и
            крыши.
          </p>
          <div class="facts">
            <div class="fact">
              <strong>10</strong>
              человек, чтобы каждый успел сказать по делу
            </div>
            <div class="fact">
              <strong>1</strong>
              живой кейс на весь вечер
            </div>
            <div class="fact">
              <strong>0</strong>
              установок: всё открывается в браузере
            </div>
          </div>
        </div>
        <div class="place-grid">
          <img
            class="tall"
            :src="canalEvening"
            alt="Вечерняя Фонтанка и мокрый гранит набережной"
          />
          <div class="stack">
            <img :src="roofs" alt="Крыши Петербурга и Лахта-центр вдали" />
            <img
              class="room-photo"
              :src="room"
              alt="Комната с высокими окнами и паркетом"
            />
          </div>
        </div>
      </div>
    </section>

    <section id="dasha">
      <div class="wrap split">
        <div>
          <p class="section-kicker">Первый кейс</p>
          <h2>На сборе помогаем Дарье найти заказчика</h2>
          <p class="lead">
            Дарья собирает городские, дворовые и зимние программы в Петербурге
            под ключ. За вечер разбираем её оффер и тем же путём смотрим задачи
            других участников event.
          </p>
          <div class="proof-row">
            <div v-for="item in proof" :key="item.label" class="fact">
              <strong>{{ item.value }}</strong>
              {{ item.label }}
            </div>
          </div>
          <p class="lead links">
            <a :href="offerUrl" target="_blank" rel="noreferrer">Открытый оффер</a>
            ·
            <a :href="portfolioUrl" target="_blank" rel="noreferrer">Портфолио</a>
          </p>
        </div>
        <div class="portrait-stack">
          <img :src="dashaProfile" alt="Дарья Драгун с рабочей тетрадью" />
          <img :src="dashaHost" alt="Дарья Драгун ведёт программу с микрофоном" />
        </div>
      </div>
      <div class="wrap photo-row">
        <img :src="newyearYard" alt="Новогодняя дворовая программа у ёлки" />
        <img :src="unityHost" alt="Площадка городского праздника" />
      </div>
    </section>

    <section class="case" id="segments">
      <div class="wrap">
        <p class="section-kicker">Сегментация аудитории</p>
        <h2>Кого проверяем на живом оффере</h2>
        <p class="lead">
          Это рабочая карта для встречи. Длина полосы показывает, насколько
          сегмент опирается на открытые кейсы Дарьи. Рыночные доли соберём
          агентами и проверим залом.
        </p>

        <div class="chart" aria-label="Карта сегментов аудитории Дарьи Драгун">
          <button
            v-for="item in segments"
            :key="item.id"
            class="bar-row"
            :class="{ active: item.id === activeSegment }"
            type="button"
            @click="activeSegment = item.id"
          >
            <span class="bar-name">{{ item.name }}</span>
            <span class="bar-track">
              <span class="bar-fill" :style="{ width: item.width + '%' }" />
            </span>
            <span class="bar-fit">{{ item.fit }}</span>
          </button>
        </div>

        <article class="segment-detail">
          <p class="section-kicker">{{ currentSegment.fit }}</p>
          <h3>{{ currentSegment.name }}</h3>
          <p>{{ currentSegment.why }}</p>
        </article>
      </div>
    </section>

    <section id="sales">
      <div class="wrap">
        <p class="section-kicker">Визуализация урока продаж</p>
        <h2>Сначала аудитория, потом воронка</h2>
        <p class="lead">
          На странице Дарьи уже есть путь заявки. Урок продаж начинается раньше:
          кто входит в этот путь и с какой задачей.
        </p>

        <div class="lesson-grid">
          <button
            v-for="(item, index) in lesson"
            :key="item.title"
            class="lesson-card"
            :class="{ active: index === activeLesson }"
            type="button"
            @click="activeLesson = index"
          >
            <span>0{{ index + 1 }}</span>
            <strong>{{ item.title }}</strong>
            <p>{{ item.text }}</p>
          </button>
        </div>

        <div class="funnel" aria-label="Воронка продажи с текущей страницы Дарьи">
          <article v-for="item in funnel" :key="item.step" class="funnel-step">
            <b>{{ item.step }}</b>
            <strong>{{ item.name }}</strong>
            <p>{{ item.text }}</p>
          </article>
        </div>
        <p class="chart-note">
          Воронка взята с открытого оффера. Цифры перехода между шагами соберём
          после выбора аудитории.
        </p>
      </div>
    </section>

    <section id="result">
      <div class="wrap">
        <p class="section-kicker">Результат</p>
        <h2>К концу вечера на столе лежит папка</h2>
        <div class="folder">
          <article>
            <span>01</span>
            Карта сегментов и выбранная главная аудитория
          </article>
          <article>
            <span>02</span>
            Урок продаж: кому говорим, чем доказываем, какой следующий шаг
          </article>
          <article>
            <span>03</span>
            Бриф на одну страницу под эту аудиторию
          </article>
          <article>
            <span>04</span>
            Обновлённый оффер или текст первого сообщения
          </article>
        </div>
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
            Можно прийти со своим оффером. На сборе смотрим, кому вы
            продаёте событие и какой сегмент стоит взять первым.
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
      <a href="../">Вариант про аудиторию</a>
      ·
      <a href="../segmenty/">Карта сегментов</a>
    </div>
  </footer>
</template>
