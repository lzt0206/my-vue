import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { seedSongs } from '../data/seed'

const STORAGE_KEY = 'music-playlist-songs'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) {
    // 缓存损坏时回退到示例数据
  }
  return seedSongs
}

export const useSongStore = defineStore('songs', () => {
  const songs = ref(load())

  // 状态变化后持久化到浏览器 localStorage
  watch(
    songs,
    (val) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    },
    { deep: true },
  )

  const totalCount = computed(() => songs.value.length)
  const favoriteCount = computed(() => songs.value.filter((s) => s.favorite).length)

  function nextId() {
    return songs.value.reduce((max, s) => Math.max(max, s.id), 0) + 1
  }

  const palette = ['#5b8def', '#8e6bef', '#38b2ac', '#f0932b', '#eb4d6b', '#2f9e44', '#e8a43c', '#7c6f64']

  function addSong(data) {
    const color = palette[songs.value.length % palette.length]
    songs.value.unshift({ id: nextId(), color, ...data })
  }

  function updateSong(id, data) {
    const index = songs.value.findIndex((s) => s.id === id)
    if (index > -1) {
      songs.value[index] = { ...songs.value[index], ...data }
    }
  }

  function removeSong(id) {
    songs.value = songs.value.filter((s) => s.id !== id)
  }

  function removeMany(ids) {
    const set = new Set(ids)
    songs.value = songs.value.filter((s) => !set.has(s.id))
  }

  function toggleFavorite(id) {
    const song = songs.value.find((s) => s.id === id)
    if (song) song.favorite = !song.favorite
  }

  function setRating(id, rating) {
    const song = songs.value.find((s) => s.id === id)
    if (song) song.rating = rating
  }

  return {
    songs,
    totalCount,
    favoriteCount,
    addSong,
    updateSong,
    removeSong,
    removeMany,
    toggleFavorite,
    setRating,
  }
})

// 秒 -> mm:ss
export function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
