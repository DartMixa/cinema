<template>
  <div>
    <h1>Фильмы</h1>
    <button @click="goToAdd">Добавить фильм</button>
    <MovieList
      :movies="store.movies"
      @toggle="store.toggleStatus"
      @edit="goToEdit"
      @delete="store.deleteMovie"
    />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMoviesStore } from '../stores/movies'
import MovieList from '../components/MovieList.vue'

const store = useMoviesStore()
const router = useRouter()

onMounted(() => store.loadMovies())

function goToAdd() {
  router.push('/add')
}

function goToEdit(id) {
  router.push(`/edit/${id}`)
}
</script>
