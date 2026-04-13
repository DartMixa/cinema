<template>
  <div>
    <div v-if="movies.length === 0">Нет фильмов</div>
    <MovieItem
      v-for="movie in movies"
      :key="movie.id"
      :movie="movie"
      @toggle="$emit('toggle', $event)"
      @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)"
    />
  </div>
</template>

<script setup>
import MovieItem from './MovieItem.vue'

defineProps(['movies'])
defineEmits(['toggle', 'edit', 'delete'])
</script>
