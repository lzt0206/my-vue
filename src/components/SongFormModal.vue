<script setup>
import { reactive, watch } from 'vue'
import RatingStars from './RatingStars.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  song: { type: Object, default: null },
})
const emit = defineEmits(['close', 'save'])

const form = reactive({
  title: '',
  artist: '',
  album: '',
  duration: 180,
  rating: 0,
  favorite: false,
})

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return
    if (props.song) {
      form.title = props.song.title
      form.artist = props.song.artist
      form.album = props.song.album
      form.duration = props.song.duration
      form.rating = props.song.rating
      form.favorite = props.song.favorite
    } else {
      form.title = ''
      form.artist = ''
      form.album = ''
      form.duration = 180
      form.rating = 0
      form.favorite = false
    }
  },
)

function submit() {
  if (!form.title.trim()) return
  emit('save', {
    title: form.title.trim(),
    artist: form.artist.trim() || '未知歌手',
    album: form.album.trim() || '未知专辑',
    duration: Number(form.duration) || 0,
    rating: form.rating,
    favorite: form.favorite,
  })
}
</script>

<template>
  <div v-if="open" class="overlay" @click.self="emit('close')">
    <div class="dialog">
      <h3>{{ song ? '编辑歌曲' : '添加歌曲' }}</h3>

      <div class="field">
        <label>歌曲名</label>
        <input v-model="form.title" type="text" placeholder="请输入歌曲名" />
      </div>

      <div class="row">
        <div class="field">
          <label>歌手</label>
          <input v-model="form.artist" type="text" placeholder="请输入歌手" />
        </div>
        <div class="field">
          <label>专辑</label>
          <input v-model="form.album" type="text" placeholder="请输入专辑" />
        </div>
      </div>

      <div class="row">
        <div class="field">
          <label>时长（秒）</label>
          <input v-model.number="form.duration" type="number" min="0" />
        </div>
        <div class="field">
          <label>评分</label>
          <RatingStars :rating="form.rating" @select="(r) => (form.rating = r)" />
        </div>
      </div>

      <label class="check-row">
        <input v-model="form.favorite" type="checkbox" />
        收藏这首歌
      </label>

      <div class="footer">
        <button type="button" class="btn cancel" @click="emit('close')">取消</button>
        <button type="button" class="btn save" :disabled="!form.title.trim()" @click="submit">
          保存
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(8, 10, 18, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
.dialog {
  width: 440px;
  max-width: 92vw;
  background: #1c2233;
  border: 1px solid #2a3147;
  border-radius: 18px;
  padding: 24px;
}
h3 {
  margin: 0 0 18px;
  color: #f2f4f8;
}
.field {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}
.row {
  display: flex;
  gap: 14px;
}
label {
  font-size: 13px;
  color: #8b93ab;
}
input[type='text'],
input[type='number'] {
  background: #12161f;
  border: 1px solid #2a3147;
  border-radius: 10px;
  padding: 10px 12px;
  color: #f2f4f8;
  outline: none;
}
input:focus {
  border-color: #5b8def;
}
.check-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #c4cadd;
  font-size: 14px;
  margin-bottom: 18px;
}
.check-row input {
  width: 16px;
  height: 16px;
  accent-color: #5b8def;
}
.footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.btn {
  border-radius: 10px;
  padding: 10px 18px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid transparent;
}
.cancel {
  background: transparent;
  color: #c4cadd;
  border-color: #2f3750;
}
.save {
  background: #5b8def;
  color: #fff;
}
.save:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
