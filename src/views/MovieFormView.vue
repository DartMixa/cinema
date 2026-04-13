<template>
  <div>
    <h1>{{ isEdit ? 'Редактировать' : 'Добавить' }} фильм</h1>
    <form @submit.prevent="save">
      <div>
        <input v-model="form.title" placeholder="Название" />
        <span v-if="errors.title">{{ errors.title }}</span>
      </div>
      <div>
        <select v-model="form.genre">
          <option value="">Выберите жанр</option>
          <option value="comedy">Комедия</option>
          <option value="drama">Драма</option>
          <option value="scifi">Фантастика</option>
          <option value="action">Боевик</option>
        </select>
        <span v-if="errors.genre">{{ errors.genre }}</span>
      </div>
      <div>
        <input v-model.number="form.year" type="number" placeholder="Год" />
        <span v-if="errors.year">{{ errors.year }}</span>
      </div>
      <div>
        <input v-model="form.director" placeholder="Режиссер" />
        <span v-if="errors.director">{{ errors.director }}</span>
      </div>
      <div>
        <input v-model="form.watchDate" type="date" />
        <span v-if="errors.watchDate">{{ errors.watchDate }}</span>
      </div>
      <button>Сохранить</button>
      <button type="button" @click="cancel">Отмена</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMoviesStore } from '../stores/movies'

const route = useRoute()
const router = useRouter()
const store = useMoviesStore()

const isEdit = ref(false)
const movieId = ref(null)
const errors = ref({})

const form = ref({
  title: '',
  genre: '',
  year: null,
  director: '',
  watchDate: '',
  status: 'not_watched',
})

onMounted(() => {
  store.loadMovies()
  if (route.params.id) {
    isEdit.value = true
    movieId.value = Number(route.params.id)
    const movie = store.movies.find((m) => m.id === movieId.value)
    if (movie) {
      form.value = { ...movie }
    }
  }
})

function validate() {
  errors.value = {}

  if (!form.value.title || form.value.title.length < 2 || form.value.title.length > 40) {
    errors.value.title = 'Название от 2 до 40 символов'
  }

  if (!form.value.genre) {
    errors.value.genre = 'Выберите жанр'
  }

  const currentYear = new Date().getFullYear()
  if (!form.value.year || form.value.year < 1990 || form.value.year > currentYear) {
    errors.value.year = `Год от 1990 до ${currentYear}`
  }

  const nameParts = form.value.director.trim().split(' ')
  if (nameParts.length < 2 || nameParts.length > 3) {
    errors.value.director = 'Два или три слова'
  } else {
    for (let part of nameParts) {
      if (part[0] !== part[0].toUpperCase()) {
        errors.value.director = 'Каждое слово с большой буквы'
        break
      }
    }
  }

  if (form.value.watchDate) {
    const today = new Date().toISOString().split('T')[0]
    if (form.value.watchDate > today) {
      errors.value.watchDate = 'Дата не позже текущей'
    }
  }

  return Object.keys(errors.value).length === 0
}

function save() {
  if (!validate()) return

  if (isEdit.value) {
    store.updateMovie(movieId.value, form.value)
  } else {
    store.addMovie(form.value)
  }
  router.push('/')
}

function cancel() {
  router.push('/')
}
</script>
