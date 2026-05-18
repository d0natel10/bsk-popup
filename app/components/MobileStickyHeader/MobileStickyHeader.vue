<script setup lang="ts">
defineProps<{
  visible: boolean
}>()
</script>

<template>
  <Transition name="sticky-fade">
    <div v-if="visible" class="sticky-header">
      <div class="sticky-header__ticker-wrap">
        <div class="sticky-header__ticker">
          <span>Средняя ставка по ипотеке в России превысила 8%</span>
          <span>Средняя ставка по ипотеке в России превысила 8%</span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.sticky-header {
  position: fixed;
  top: 62px;
  left: 4px;
  right: 50px;
  height: 48px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: $color-bg-white;
  border-top-left-radius: $header-radius;
  z-index: 999;
  overflow: hidden;
  box-shadow: $shadow-header;

  &::after {
    @include fade-right-gradient;
  }

  &__ticker-wrap {
    flex: 1;
    overflow: hidden;
    padding-left: 12px;
  }

  &__ticker {
    width: max-content;
    display: flex;
    align-items: center;
    gap: 40px;
    @include ticker-animation(stickyTicker);

    span {
      white-space: nowrap;
      flex-shrink: 0;
      @include font-unbounded(18px, 18px);
      color: $color-text-primary;
    }
  }

  @include tablet-up {
    display: none;
  }
}

@keyframes stickyTicker {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

// Transition
.sticky-fade-enter-active,
.sticky-fade-leave-active {
  transition: all 0.25s ease;
}

.sticky-fade-enter-from,
.sticky-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>