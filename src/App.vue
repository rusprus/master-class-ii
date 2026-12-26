<script setup>
import { computed, reactive, ref } from 'vue'
import canalEvening from './assets/canal-evening.jpg'
import windowCoffee from './assets/window-coffee.jpg'
import dashaHero from './assets/dasha/hero.webp'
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
  place: 'Встреча у Фонтанки',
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
    'Заявка на разбор аудитории',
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
      <a class="brand" href="#top" @click="closeMenu">Аудитория события</a>
      <button class="menu-btn" type="button" @click="menuOpen = !menuOpen">
        {{ menuOpen ? 'Закрыть' : 'Меню' }}
      </button>
      <nav class="nav" :class="{ open: menuOpen }">
        <a href="#dasha" @click="closeMenu">Дарья</a>
        <a href="#segments" @click="closeMenu">Сегменты</a>
        <a href="#sales" @click="closeMenu">Урок продаж</a>
        <a href="#method" @click="closeMenu">Как работаем</a>
        <a class="btn" href="#signup" @click="closeMenu">Записаться</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero hero-split">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <div class="eyebrow">Помогаем своим в event · {{ event.city }}</div>
          <h1>Точнее аудитория для тех, кто делает события</h1>
          <p>
            Берём живой оффер Дарьи Драгун и вместе определяем, кому его
            продавать. Тем же путём разбираем задачи других event-менеджеров и
            ведущих. Агенты собирают исследование, зал проверяет сегменты.
          </p>
          <div class="hero-actions">
            <a class="btn" href="#signup">Прийти на разбор</a>
            <a class="btn btn-ghost" href="#segments">Смотреть сегменты</a>
          </div>
          <div class="meta-row">
            <span class="chip">{{ event.timeLabel }}</span>
            <span class="chip">{{ event.seats }}</span>
            <span class="chip">{{ event.duration }}</span>
          </div>
        </div>
        <figure class="hero-portrait">
          <img :src="dashaHero" alt="Дарья Драгун, event-менеджер" />
          <figcaption>Дарья Драгун · первый живой кейс</figcaption>
        </figure>
      </div>
    </section>

    <section id="dasha">
      <div class="wrap split">
        <div>
          <p class="section-kicker">Первый кейс</p>
          <h2>Помогаем Дарье найти своего заказчика</h2>
          <p class="lead">
            Дарья собирает городские, дворовые и зимние программы в Петербурге
            под ключ. На встрече мы как команда помогаем ей и другим участникам
            event точнее назвать аудиторию и следующий шаг продажи.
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

    <section id="method">
      <div class="wrap">
        <p class="section-kicker">Как работаем</p>
        <h2>Агенты собирают, зал проверяет, человек принимает</h2>
        <div class="steps">
          <article class="step">
            <b>01</b>
            <div>
              <strong>Агент читает оффер и открытые следы</strong>
              <p>Страницы, кейсы, похожие предложения, каналы, где заказчик ищет исполнителя.</p>
            </div>
          </article>
          <article class="step">
            <b>02</b>
            <div>
              <strong>Собираем сегменты</strong>
              <p>Каждая гипотеза получает опору: кейс, канал, тип заказчика. Слабые гипотезы помечаем отдельно.</p>
            </div>
          </article>
          <article class="step">
            <b>03</b>
            <div>
              <strong>Зал из event проверяет жизнью площадки</strong>
              <p>Менеджеры и ведущие говорят, какой заказчик живой и какой фразой с ним говорить.</p>
            </div>
          </article>
          <article class="step">
            <b>04</b>
            <div>
              <strong>Собираем бриф и первый материал</strong>
              <p>Одна главная аудитория, урок продаж, правка оффера или текст первого касания.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="result">
      <div class="wrap">
        <p class="section-kicker">Результат</p>
        <h2>Папка, с которой можно идти к заказчику</h2>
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

    <section id="place">
      <div class="wrap split">
        <div>
          <p class="section-kicker">Где встречаемся</p>
          <h2>Петербург, вид на Фонтанку</h2>
          <p class="lead">
            Десять человек, один экран, разбор живого кейса. Место нужно для
            работы и разговора, центр встречи — аудитория и продажа.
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
          <h2>Разбор для Дарьи и своих из event</h2>
          <p class="lead">
            Можно прийти с своим оффером. На встрече смотрим, кому вы на самом
            деле продаёте событие и какой сегмент стоит взять первым.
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
      Аудитория события · {{ event.city }} ·
      <a :href="event.phoneHref">{{ event.phoneDisplay }}</a>
      · {{ event.telegramHint }}
      ·
      <a href="./sbor/">Сбор у Фонтанки</a>
      ·
      <a href="./segmenty/">Карта сегментов</a>
    </div>
  </footer>
</template>
