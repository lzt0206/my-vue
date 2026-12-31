<script setup>
import { formatDuration } from '../store/songs'
import RatingStars from './RatingStars.vue'

defineProps({
  song: { type: Object, required: true },
  view: { type: String, default: 'card' },
  selected: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-select', 'edit', 'delete', 'toggle-favorite', 'rate'])
</script>

<template>
  <div class="song" :class="[view, { selected }]">
    <label class="check" @click.stop>
      <input
        type="checkbox"
        :checked="selected"
        @change="emit('toggle-select', song.id)"
      />
    </label>

    <div class="cover" :style="{ background: song.color }">
      <span class="cover-letter">{{ song.title.slice(0, 1) }}</span>
    </div>

    <div class="info">
      <div class="title-row">
        <span class="title">{{ song.title }}</span>
        <span class="duration">{{ formatDuration(song.duration) }}</span>
      </div>
      <div class="meta">{{ song.artist }} · {{ song.album }}</div>
      <div class="rating-row">
        <RatingStars :rating="song.rating" @select="(r) => emit('rate', song.id, r)" />
        <span class="rating-text">{{ song.rating }}.0</span>
      </div>
    </div>

    <div class="actions">
      <button
        type="button"
        class="heart"
        :class="{ liked: song.favorite }"
        :title="song.favorite ? '取消收藏' : '收藏'"
        @click="emit('toggle-favorite', song.id)"
      >
        {{ song.favorite ? '♥' : '♡' }}
      </button>
      <button type="button" class="btn edit" @click="emit('edit', song)">编辑</button>
      <button type="button" class="btn remove" @click="emit('delete', song.id)">删除</button>
    </div>
  </div>
</template>

<style scoped>
.song {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border-radius: 16px;
  background: #1c2233;
  border: 1px solid #2a3147;
  transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}
.song:hover {
  transform: translateY(-2px);
  border-color: #3d465f;
  background: #21283c;
}
.song.selected {
  border-color: #5b8def;
  background: #232c44;
}
.check {
  display: flex;
  align-items: center;
}
.check input {
  width: 16px;
  height: 16px;
  accent-color: #5b8def;
}
.cover {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.cover-letter {
  font-size: 24px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
}
.info {
  flex: 1;
  min-width: 0;
}
.title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.title {
  font-size: 16px;
  font-weight: 600;
  color: #f2f4f8;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.duration {
  font-size: 13px;
  color: #8b93ab;
  flex-shrink: 0;
}
.meta {
  margin-top: 3px;
  font-size: 13px;
  color: #8b93ab;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rating-row {
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.rating-text {
  font-size: 12px;
  color: #8b93ab;
}
.actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.heart {
  border: none;
  background: transparent;
  font-size: 22px;
  cursor: pointer;
  color: #3a4256;
  line-height: 1;
}
.heart.liked {
  color: #eb4d6b;
}
.btn {
  border: 1px solid #2f3750;
  background: transparent;
  color: #c4cadd;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 13px;
  cursor: pointer;
}
.btn.edit:hover {
  border-color: #5b8def;
  color: #5b8def;
}
.btn.remove:hover {
  border-color: #eb4d6b;
  color: #eb4d6b;
}

/* 列表视图：紧凑横排 */
.song.list {
  border-radius: 12px;
  padding: 12px 16px;
}
</style>
