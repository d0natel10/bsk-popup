<script setup lang="ts">

</script>

<template>
  <div class="news-exit">
    <img
      class="news-exit__icon"
      src="/images/white-cross.png"
      alt="news exit button icon"
      loading="lazy"
    />
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

$mask-exit: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABQCAYAAADRAH3kAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAKiSURBVHgB7d3PbdRAFMfx33iJxDElTNIAyyniFOjA6SBUEKgg0AFUQDrAHSQXFNjLQgemAnIP6+GNyUpWpEj5s89+s+/3OVm5RfpqZjyz8oRFPDrEBlSzFFNC7BLmIWAuf4og8wKUfIv1fKfCIRKO8T8IMkgtgKGbGE7k8RhkyigBrF3GOs4CvnJEsGPUANa+79fvKuBUHndBk5okgKwfDSqcg4vFSVWYyKu2aVcd3sgi8SdoMpONAGvLWO9eBxkJuC6YxOQBZH0EFZbgdDC6yaaAoZdtc9VPB8AVaFQmAsjymiB1eAsalZkAsoO2aWQ7uQGNxlQAmZwlvAengtGYCyBPBbIy/QQahbkAsmcdPoOjwChMBpDfCuRI+QKkzmQA2d9VPwqQMhMbQXdZ7Nd/wAMjVWZHgIzTgD7TAciewAVIlekAqoDfIFWmA7he8ahYm+kAnnMvQJ3pt4BM3gQSSI3pEYD0MQDnGIBzDMA5BuAcA3COATjHAJxjAM4xAOcYgHMMwDkG4BwDcI4BOMcAnGMAzjEA5xiAcwzAOQbgHANwjgE4xwCcYwDOMQDnGIBzDMA5BuAcA3COATjHAJxjAM6VEAA/E6OIAThnPoAQ+KUwTfZHgIQWpMZ8AAn4BVJjPoCdjlfIaDIfQL47APxmsJoi9gH41XA9RQTAK2T0FBFAf4UML5JSUcxWMEcBHcUEwFFAh/mvhd+22KuXvGl8c4o7DVwlHIFTwcYUF0C+WXTV9dfL0gYU+XsAieAsdfgAerLi1gBDP2J9GiqG8BRFB5BJBLVE8AW8YPJRig8gu4x1nFU4l8cIepCtCGCNU8LDbdWPQg/a5qO8IezJ4xnoXrZqBBi6mRZey1HyCTeO7ra1AQytY5B/9kVKEkPo1woRhH+eyoqADy9wTgAAAABJRU5ErkJggg==");

.news-exit {
  position: fixed;
  top: 84px;
  right: 32px;
  z-index: 1001;
  align-items: center;
  background-color: $color-brand-red;
  cursor: pointer;
  display: flex;
  font-size: 0;
  height: 76px;
  border-top-right-radius: $header-radius;
  justify-content: center;
  padding-left: 40px;
  backdrop-filter: blur(8px);
  box-shadow: $shadow-exit;
  -webkit-mask-image: $mask-exit;
  mask-image: $mask-exit;
  -webkit-mask-position: right;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  transition: opacity 0.3s ease-in;
  width: 122px;

  &:hover {
    opacity: 0.6;
  }

  &__icon {
    width: 28px;
    height: 28px;
    display: block;
  }

  @include mobile {
    top: 62px;
    right: 4px;
    height: 48px;
    width: 77px;
    padding-left: 25px;
    z-index: 1001;
  }

  @include tablet-lg-only {
    top: 78px;
    right: 20px;
    height: 64px;
    width: 110px;
    padding-left: 32px;
  }
}
</style>