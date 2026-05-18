<script setup lang="ts">
</script>

<template>
  <div class="news-tags">
    <span class="news-tags__label news-tags__label--media">в СМИ</span>
    <div class="news-tags__badge news-tags__badge--sale">
      <p class="news-tags__badge-text">Акции</p>
    </div>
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

      &::before {
        content: "%";
        width: 11px;
        height: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: $color-brand-red;
        color: $color-text-white;
        font-size: 8px;
        text-align: center;
        font-weight: 500;
        line-height: 1;
        flex-shrink: 0;
        margin-right: 8px;
        padding-top: 1px;
      }
    }
  }

  &__badge-text {
    color: $color-brand-red;
    @include font-onest-regular(14px, 18px);
  }
}
</style>