<script setup lang="ts">
defineProps<{
  articleTitle: string
}>()
</script>

<template>
  <nav class="breadcrumb">
    <ul class="breadcrumb__list">
      <li class="breadcrumb__item">главная</li>
      <li class="breadcrumb__item">новости</li>
      <li class="breadcrumb__current">{{ articleTitle }}</li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.breadcrumb {
  display: flex;
  align-self: flex-start;
  margin-top: 34px;
  width: 100%;
  overflow: hidden;

  @include mobile {
    margin-top: 16px;
    position: relative;

    &::after {
      @include fade-right-gradient;
    }
  }

  @include tablet-lg-only {
    margin-top: 28px;
  }

  &__list {
    display: flex;
    gap: 8px;

    @include mobile {
      width: max-content;
      @include ticker-animation(breadTicker);
    }

    @include tablet-sm-up {
      animation: none !important;
      width: auto;
      flex-wrap: wrap;
    }
  }

  &__item {
    @include font-onest-medium(15px, 15px);
    letter-spacing: 4%;
    text-transform: uppercase;
    color: $color-text-primary;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;

    &::after {
      content: "•";
      margin-left: 8px;
      color: $color-text-primary;
    }

    @include tablet-sm-up {
      white-space: normal;
      flex-shrink: 1;
    }

    @include mobile {
      font-size: 12px;
      line-height: 12px;
    }
  }

  &__current {
    @include font-onest-medium(15px, 15px);
    letter-spacing: 4%;
    text-transform: uppercase;
    color: $color-text-primary;
    opacity: 0.5;
    white-space: nowrap;
    flex-shrink: 0;

    @include tablet-sm-up {
      white-space: normal;
      flex-shrink: 1;
    }

    @include mobile {
      font-size: 12px;
      line-height: 12px;
    }
  }
}

@keyframes breadTicker {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
</style>