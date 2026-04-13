<template>
  <div class="movie-item">
    <h3>{{ movie.title }} ({{ movie.year }})</h3>
    <p>Жанр: {{ genreLabel }}</p>
    <p>Режиссер: {{ movie.director }}</p>
    <p>Дата просмотра: {{ movie.watchDate || 'не указана' }}</p>
    <p>
      Статус:
      <span @click="$emit('toggle', movie.id)" class="status">
        {{ statusLabel }}
      </span>
    </p>
    <button @click="$emit('edit', movie.id)">Редактировать</button>
    <button @click="$emit('delete', movie.id)">Удалить</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps(['movie'])
defineEmits(['toggle', 'edit', 'delete'])

const genreMap = {
  comedy: 'Комедия',
  drama: 'Драма',
  scifi: 'Фантастика',
  action: 'Боевик',
}

const statusMap = {
  not_watched: 'Не смотрел',
  watching: 'Смотрю',
  watched: 'Просмотрено',
}

const genreLabel = computed(() => genreMap[props.movie.genre] || props.movie.genre)
const statusLabel = computed(() => statusMap[props.movie.status] || props.movie.status)
</script>

<style scoped>
.movie-item {
  border: 1px solid #cccccc;
  padding: 10px;
  margin: 10px 0;
}
.status {
  color: rgb(255, 0, 0);
  text-decoration: underline;
}
</style>
