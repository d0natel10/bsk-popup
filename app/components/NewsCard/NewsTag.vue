<script setup lang="ts">
import { computed } from 'vue'
import type { TagGroup } from '../../types/news'
const props = defineProps<{ tags?: TagGroup[] | null }>()

const flattened = computed(() => {
  if (!props.tags || !props.tags.length) return []
  const all = props.tags.flatMap(group => (group.values || []).map(v => v.name))
  return all.filter((t, i, arr) => arr.indexOf(t) === i)
})

const labelText = computed(() => flattened.value[0] || 'в СМИ')
const badges = computed(() => (flattened.value.length ? flattened.value.slice(1) : ['Акции']))
</script>

<template>
  <div class="news-tags">
    <span class="news-tags__label news-tags__label--media">{{ labelText }}</span>
    <template v-for="(b, i) in badges" :key="i">
      <div class="news-tags__badge news-tags__badge--sale">
        <p class="news-tags__badge-text">{{ b }}</p>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.news-tags {
  display: flex;
  align-items: center;
  gap: 8px;

  &__label {
    @include tag-base;

    &--media {
      border: 1px solid $color-brand-purple;
      color: $color-brand-purple;
    }
  }

  &__badge {
    @include tag-base;

    &--sale {
      border: 1px solid $color-brand-red;
    }
  }

  &__badge-text {
    color: $color-brand-red;
    @include font-onest-regular(14px, 18px);
  }
}
</style>