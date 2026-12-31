<script setup>
import { ref, computed } from 'vue'
import { useSongStore } from './store/songs'
import SongItem from './components/SongItem.vue'
import SongFormModal from './components/SongFormModal.vue'

const store = useSongStore()

const view = ref('card') // card | list
const filter = ref('all') // all | favorite
const keyword = ref('')
const selectedIds = ref([])
const modalOpen = ref(false)
const editingSong = ref(null)

const filteredSongs = computed(() => {
  return store.songs.filter((s) => {
    const matchFilter = filter.value === 'favorite' ? s.favorite : true
    const kw = keyword.value.trim().toLowerCase()
    const matchKw =
      !kw ||
      s.title.toLowerCase().includes(kw) ||
      s.artist.toLowerCase().includes(kw) ||
      s.album.toLowerCase().includes(kw)
    return matchFilter && matchKw
  })
})

const allChecked = computed(
  () =>
    filteredSongs.value.length > 0 &&
    filteredSongs.value.every((s) => selectedIds.value.includes(s.id)),
)

function toggleSelect(id) {
  const i = selectedIds.value.indexOf(id)
  if (i > -1) selectedIds.value.splice(i, 1)
  else selectedIds.value.push(id)
}

function toggleSelectAll() {
  if (allChecked.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = filteredSongs.value.map((s) => s.id)
  }
}

function openAdd() {
  editingSong.value = null
  modalOpen.value = true
}

function openEdit(song) {
  editingSong.value = song
  modalOpen.value = true
}

function onSave(payload) {
  if (editingSong.value) {
    store.updateSong(editingSong.value.id, payload)
  } else {
    store.addSong(payload)
  }
  modalOpen.value = false
}

function deleteOne(id) {
  const song = store.songs.find((s) => s.id === id)
  if (song && window.confirm(`确定删除《${song.title}》吗？`)) {
    store.removeSong(id)
    selectedIds.value = selectedIds.value.filter((x) => x !== id)
  }
}

function deleteSelected() {
  if (selectedIds.value.length === 0) return
  if (window.confirm(`确定删除选中的 ${selectedIds.value.length} 首歌曲吗？`)) {
    store.removeMany(selectedIds.value)
    selectedIds.value = []
  }
}
</script>

<template>
  <div class="page">
    <header class="hero">
      <div>
        <h1>🎧 个人音乐歌单</h1>
        <p class="subtitle">共 {{ store.totalCount }} 首歌曲 · 已收藏 {{ store.favoriteCount }} 首</p>
      </div>
      <button type="button" class="primary" @click="openAdd">＋ 添加歌曲</button>
    </header>

    <section class="toolbar">
      <input
        v-model="keyword"
        type="text"
        class="search"
        placeholder="搜索歌曲 / 歌手 / 专辑"
      />

      <div class="tabs">
        <button :class="{ active: filter === 'all' }" @click="filter = 'all'">全部</button>
        <button :class="{ active: filter === 'favorite' }" @click="filter = 'favorite'">收藏</button>
      </div>

      <div class="view-toggle">
        <button :class="{ active: view === 'card' }" @click="view = 'card'">卡片</button>
        <button :class="{ active: view === 'list' }" @click="view = 'list'">列表</button>
      </div>

      <label class="select-all">
        <input type="checkbox" :checked="allChecked" @change="toggleSelectAll" />
        全选
      </label>

      <button
        type="button"
        class="danger"
        :disabled="selectedIds.length === 0"
        @click="deleteSelected"
      >
        删除选中（{{ selectedIds.length }}）
      </button>
    </section>

    <section v-if="filteredSongs.length" class="songs" :class="view">
      <SongItem
        v-for="song in filteredSongs"
        :key="song.id"
        :song="song"
        :view="view"
        :selected="selectedIds.includes(song.id)"
        @toggle-select="toggleSelect"
        @edit="openEdit"
        @delete="deleteOne"
        @toggle-favorite="store.toggleFavorite"
        @rate="store.setRating"
      />
    </section>

    <div v-else class="empty">
      <p>暂无歌曲</p>
      <button type="button" class="primary" @click="openAdd">添加第一首</button>
    </div>

    <SongFormModal
      :open="modalOpen"
      :song="editingSong"
      @close="modalOpen = false"
      @save="onSave"
    />
  </div>
</template>

<style scoped>
.page {
  max-width: 1080px;
  margin: 0 auto;
  padding: 32px 20px 60px;
}
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}
h1 {
  margin: 0;
  font-size: 28px;
  color: #f2f4f8;
}
.subtitle {
  margin: 6px 0 0;
  color: #8b93ab;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
}
.search {
  flex: 1;
  min-width: 200px;
  background: #1c2233;
  border: 1px solid #2a3147;
  border-radius: 12px;
  padding: 10px 14px;
  color: #f2f4f8;
  outline: none;
}
.search:focus {
  border-color: #5b8def;
}
.tabs,
.view-toggle {
  display: flex;
  background: #1c2233;
  border: 1px solid #2a3147;
  border-radius: 12px;
  padding: 4px;
}
.tabs button,
.view-toggle button {
  border: none;
  background: transparent;
  color: #8b93ab;
  padding: 7px 14px;
  border-radius: 9px;
  cursor: pointer;
  font-size: 13px;
}
.tabs button.active,
.view-toggle button.active {
  background: #2a3550;
  color: #f2f4f8;
}
.select-all {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #c4cadd;
  font-size: 13px;
}
.select-all input {
  width: 15px;
  height: 15px;
  accent-color: #5b8def;
}
.songs {
  display: grid;
  gap: 14px;
}
.songs.card {
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
}
.songs.list {
  display: flex;
  flex-direction: column;
}
.primary {
  background: #5b8def;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 11px 18px;
  font-size: 14px;
  cursor: pointer;
}
.danger {
  background: transparent;
  border: 1px solid #eb4d6b;
  color: #eb4d6b;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 13px;
  cursor: pointer;
}
.danger:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.empty {
  text-align: center;
  padding: 60px 0;
  color: #8b93ab;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
</style>
