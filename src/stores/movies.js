import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useMoviesStore = defineStore('movies', () => {
  const movies = ref([])

  function loadMovies() {
    const saved = localStorage.getItem('cinema_movies')
    movies.value = saved ? JSON.parse(saved) : []
  }

  function saveMovies() {
    localStorage.setItem('cinema_movies', JSON.stringify(movies.value))
  }

  function addMovie(movie) {
    movies.value.push({ ...movie, id: Date.now() })
    saveMovies()
  }

  function updateMovie(id, updatedMovie) {
    const index = movies.value.findIndex((m) => m.id === id)
    if (index !== -1) {
      movies.value[index] = { ...movies.value[index], ...updatedMovie }
      saveMovies()
    }
  }

  function deleteMovie(id) {
    movies.value = movies.value.filter((m) => m.id !== id)
    saveMovies()
  }

  function toggleStatus(id) {
    const movie = movies.value.find((m) => m.id === id)
    if (movie) {
      const statuses = ['not_watched', 'watching', 'watched']
      const currentIndex = statuses.indexOf(movie.status)
      movie.status = statuses[(currentIndex + 1) % statuses.length]
      saveMovies()
    }
  }

  return { movies, loadMovies, addMovie, updateMovie, deleteMovie, toggleStatus }
})
