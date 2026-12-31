<script setup>
const props = defineProps({
  rating: { type: Number, default: 0 },
  readonly: { type: Boolean, default: false },
})
const emit = defineEmits(['select'])

function pick(i) {
  if (props.readonly) return
  emit('select', i + 1)
}
</script>

<template>
  <div class="stars" :class="{ readonly }">
    <button
      v-for="i in 5"
      :key="i"
      type="button"
      class="star"
      :class="{ active: i <= rating }"
      :disabled="readonly"
      @click="pick(i)"
    >
      ★
    </button>
  </div>
</template>

<style scoped>
.stars {
  display: inline-flex;
  gap: 2px;
}
.star {
  border: none;
  background: transparent;
  font-size: 16px;
  line-height: 1;
  color: #3a4256;
  cursor: pointer;
  padding: 0 1px;
}
.star.active {
  color: #f5b301;
}
.star.readonly,
.star:disabled {
  cursor: default;
}
</style>
