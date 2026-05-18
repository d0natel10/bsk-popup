<script setup lang="ts">
import { computed } from 'vue'
import type { NextNews } from '../../types/news'
const props = defineProps<{ nextNews?: NextNews | null }>()
const emit = defineEmits<{
  (e: 'open', slug: string): void
}>()

const flattened = computed(() => {
  if (!props.nextNews || !props.nextNews.tags) return []
  const all = props.nextNews.tags.flatMap((g: any) => (g.values || []).map((v: any) => ({ name: v.name, code: v.code })))

  return all.filter((t: any, i: number, arr: any[]) => arr.findIndex(x => x.name === t.name) === i)
})

const openNext = () => {
  if (!props.nextNews) {
    console.warn('NextArticle: Следующая новость не найдена')
    return
  }

  if (props.nextNews && props.nextNews.code) {
    emit('open', props.nextNews.code)
  }
}
</script>

<template>
  <section class="next-article">
    <h2 class="next-article__heading">Следующая статья</h2>
    <div class="next-article__wrapper">
      <div class="next-article__card" @click="openNext">
        <div class="next-article__image-side">
          <div class="next-article__image-wrap">
            <img
              class="next-article__image"
              :src="props.nextNews?.picture || '/images/next-news.jpg'"
              :alt="props.nextNews?.title || 'next article image'"
              loading="lazy"
            />
            <p class="next-article__image-date">{{ props.nextNews?.date || '06.10.2023' }}</p>
          </div>
        </div>

        <div class="next-article__content">
          <h3 class="next-article__title">
            {{ props.nextNews?.title || 'Правительство продлило «Льготную ипотеку» и расширило «Семейную».' }}
          </h3>
          <div class="next-article__tags">
            <template v-if="flattened.length">
              <template v-for="(t, i) in flattened" :key="t.code + i">
                <span v-if="i === 0" class="next-article__tag next-article__tag--media">{{ t.name }}</span>
                <div v-else class="next-article__tag-badge">
                  <p class="next-article__tag-badge-text">{{ t.name }}</p>
                </div>
              </template>
            </template>
            <template v-else>
              <span class="next-article__tag next-article__tag--media">в СМИ</span>
              <div class="next-article__tag-badge">
                <p class="next-article__tag-badge-text">Акции</p>
              </div>
            </template>
          </div>
        </div>
      </div>

      <div class="next-article__arrow">
        <svg
          class="next-article__arrow-icon"
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.37423 20L36.634 20M27.3473 10L36.634 20L27.2652 30"
            stroke="#CA2250"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.next-article {
  margin-top: auto;
  margin-bottom: 132px;

  @include mobile {
    margin-bottom: 64px;
  }

  @include tablet-lg-only {
    margin-bottom: 100px;
  }

  &__heading {
    @include font-unbounded(40px, 48px);
    color: $color-text-primary;
    margin-top: 64px;

    @include mobile {
      font-size: 20px;
      line-height: 22px;
      margin-top: 32px;
    }

    @include tablet-lg-only {
      font-size: 32px;
      line-height: 40px;
      margin-top: 48px;
    }

    @include desktop-sm-only {
      font-size: 36px;
      line-height: 44px;
    }
  }

  &__wrapper {
    position: relative;
    margin-top: 32px;

    @include mobile {
      display: flex;
      flex-direction: column;
      margin-top: 16px;
    }

    &:hover .next-article__card {
      box-shadow: $shadow-card-hover;
      color: $color-brand-red;
    }

    &:hover .next-article__image {
      transform: scale(1.06);
    }

    &:hover .next-article__arrow {
      box-shadow: $shadow-arrow-hover;
    }

    &:hover .next-article__title {
      color: $color-brand-red;
    }
  }

  &__card {
    position: relative;
    -webkit-box-flex: 0;
    background: #f3f3f3;
    display: flex;
    justify-content: space-between;
    height: 228px;
    -webkit-mask-image: url(data:image/png;base64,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);
    mask-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABCAAAADkCAYAAABJ2lXUAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAoASURBVHgB7d3hURtZFoDR2ySwbATbzkBEYBGBZyIYTwT2RgCOwN4M7AjsiQARgXEE2xksGfS+hxqXYAxIoAut1jlVFw0aMeUqfvmb+143sUV938/Ky+sys2EOy7QBAADAvrgc5q7vq26YH/W1aZqLYPKaeKISHebl5U2Zt7EMDgAAALCJrsyizF8lRnwLJunRAWIIDydl5gEAAADb0ZU5LXNeYkQXTMbGAUJ4AAAA4Bl0ZU5LhPgSTMLaAaKEh3q84rTMuwAAAIDn0ZU5tg2x+9YKECU+tOXlLFwoCQAAwPOrl1j+6X6I3Xbw0AeGJ1t8D/EBAACAl1E38r+Wv5+eBjvr3gBRfrlvYxkfPN0CAACAl3YiQuyuO49grGw+AAAAwJj8u2maT8FO+WWAGO58sPkAAADAWNWLKRfBzvhbgBieduHOBwAAAMasK3NUIsRlsBN+dQfEaYgPAAAAjFtb5mOwM25sQAxHL/4bAAAAsBscxdgRtzcgzgIAAAB2x0mwE34GiOGRm20AAADA7piXv8/Og9H7eQSj/MLqxZOzAAAAgN2yaJrmOBi1qw2IEh9qeBAfAAAA2EWz4YmOjNj1EYx3AQAAALupxoc3wahdB4h5AAAAwO6aB6N2MBy/aAMAAAB21zwYtboB8ToAAABgt7XugRi3GiDaAAAAgN33j2C0aoDw9AsAAACmoA1GywYEAAAAU+EIxogJEAAAAEyFADFiBwEAAACQTIAAAAAA0gkQAAAAQDoBAgAAAEgnQAAAAADpBAgAAAAgnQABAAAApBMgAAAAgHQCBAAAAJBOgAAAAADSCRAAAABAOgECAAAASCdAAAAAAOkECAAAACCdAAEAAACkEyAAAACAdAIEAAAAkE6AAAAAANIJEAAAAEA6AQIAAABIJ0AAAAAA6QQIAAAAIJ0AAQAAAKQTIAAAAIB0AgQAAACQToAAAAAA0gkQAAAAQDoBAgAAAEgnQAAAAADpBAgAAAAgnQABAAAApBMgAAAAgHQCBAAAAJBOgAAAAADSCRAAAABAOgECAAAASCdAAAAAAOkECAAAAKbiMBgtAQIAAICpaIPREiAAAACYChsQIyZAAAAAMBWzYLQECAAAAKaiDUZLgAAAAGAqDvu+/1cwSgIEAAAAU+IYxkgJEAAAAEzJPBglAQIAAIApsQExUk1fBAAAAEzHP5umuQxGxQYEAAAAU/MmGB0BAgAAgKl5G4yOAAEAAMDUzPq+PwxGRYAAAABgamp8+CMYFQECAACAKfotGBUBAgAAgCma930/D0ZDgAAAAGCqToLRECAAAACYKlsQIyJAAAAAMGW2IEZCgAAAAGDKbEGMRFN+EX0AAADAdHVljpqmuQxejA0IAAAApq4t8y54UTYgAAAA2Bd1C+IieBE2IAAAANgXX8v/gz8MXoQAAQAAwL5ow1MxXowAAQAAwD553/f9++DZuQMCAACAfXTcNM0ieDY2IAAAANhH9T6IWfBsBAgAAAD2Ub2MskaINngWAgQAAAD7qi1zJkI8DwECAACAfdaW+e44Rj4BAgAAgH1Xj2N893SMXAIEAAAALH0sEeI0SOExnAAAAHDTRZnfm6bpgq2xAQEAAAA31fsg6uWUfwRbYwMCAAAA7va5zAfbEE8nQAAAAMDDPpT5LEQ8ngABAAAA6+nKfAkh4lEECAAAANjMZZlv4WjGRgQIAAAAeLxFLO+JOBcj7idAAAAAwHYsYrkZ8aPEiEVwgwABAAAAORZlLmJ5d8SPWB7d6EqcuIw9JEAAAADA87scZoy6WP7Zajw5r6/biCYCBAAAAPCQRSyf/vElHkmAAAAAANbVxSMfRSpAAAAAAJvqypxushEhQAAAAACPVe+J+H2dbYiDAAAAAHicWZmzvu9/e+iDAgQAAADwFG2ZryVCvL/vQwIEAAAAsA0f74sQ7oAAAAAAtqneCfHt9psCBAAAALBNl2WObl9M6QgGAAAAsE2HZb7eflOAAAAAALZt1vf9yeobjmAAAAAAGepRjFdN09RXGxAAAABAinoU4931NzYgAAAAgCw/tyBsQAAAAABZfm5BCBAAAABApnn94ggGAAAAkK21AQEAAABkmwsQAAAAQLaZIxgAAABAtgsbEAAAAEC2QxsQAAAAQDobEAAAAEA6AQIAAABIJ0AAAAAA6QQIAAAAIJ0AAQAAAKQTIAAAAIB0AgQAAACQToAAAAAA0gkQAAAAQDoBAgAAAEgnQAAAAADpBAgAAAAgnQABAAAApBMgAAAAgHQCBAAAAJBOgAAAAADSCRAAAABAOgECAAAASCdAAAAAAOkECAAAACCdAAEAAACkEyAAAACAdAIEAAAAkE6AAAAAANIJEAAAAEA6AQIAAABIJ0AAAAAA6QQIAAAAIJ0AAQAAAKQTIAAAAIB0AgQAAACQToAAAAAA0gkQAAAAQDoBAgAAAEgnQAAAAADpBAgAAAAgnQABAAAApBMgAAAAgHQCBAAAAJBOgAAAAADSCRAAAABAOgECAAAASCdAAAAAAOkECAAAACCdAAEAAACkEyAAAACAdAIEAAAAkE6AAAAAANIJEAAAAEA6AQIAAABIJ0AAAAAA6QQIAAAAIJ0AAQAAAKQTIAAAAIB0AgQAAACQToAAAAAA0gkQAAAAQDoBAgAAAEgnQAAAAADpBAgAAAAgnQABAAAApBMgAAAAgHQCBAAAAJBOgAAAAADSCRAAAABAOgECAAAASCdAAAAAAOkECAAAACCdAAEAAACkEyAAAACAdAIEAAAAkE6AAAAAANIJEAAAAEA6AQIAAABIJ0AAAAAA6QQIAAAAIJ0AAQAAAKSrAaILAAAAgDxdDRCXAQAAAJDnKkBcBAAAAECeCwECAAAAyHa1AXEeAAAAAHnOm/q17/v/lZfDAAAAANiurmmaV9eP4fwcAAAAANu3qF+uA8RfAQAAALB9/6lfrgJE0zSLGIoEAAAAwJZclOZw9fCLg5U3PwQAAADA9ny6/odm9d2+78/KyzwAAAAAnubq8snrbw5u/UtbEAAAAMA2HK9+cyNADHdBfAoAAACAx/tUGkO3+kZz+xN93x+Wl+9l2gAAAADYTFfmqASIy9U3m199skSINpYR4jAAAAAA1lOjw9Ht7YequesnSoSYxTJCAAAAAKzj6Pqxm7cd3PUTww/8GQAAAAAPe3tXfKiaeMCwCVEfz+k4BgAAAHBbPXZxfF98qB4MENVwJ0SNEG0AAAAALHWxjA/dQx88iDUM/6Gj8IhOAAAAYKk2gqN14kO11gbEKtsQAAAAsNcWZU5LeDjf5IfW2oBYVctGmVexvKDyIgAAAIB9sCgzL03geNP4UG28AXHbcEnlu/qHCFsRAAAAMCX1gsnPZb49JjqsenKAWDXEiNexDBGz4bUNAAAAYOy6WAaHi2HOH3qyxSb+D5qmrGtOJsL1AAAAAElFTkSuQmCC);
    -webkit-mask-position: right;
    mask-position: right;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    width: 100%;
    cursor: pointer;
    box-shadow: $shadow-card;
    transition: box-shadow 0.35s ease, transform 0.35s ease, color 0.35s ease;

    @include mobile {
      border-radius: $header-radius;
      flex-direction: column;
      height: auto;
      -webkit-mask-image: none !important;
      mask-image: none !important;
    }

    @include tablet-lg-only {
      height: 200px;
    }

    @include desktop-sm-only {
      height: 216px;
    }
  }

  &__image-side {
    display: flex;
    align-items: center;
  }

  &__image-wrap {
    position: relative;
    width: 320px;
    height: 220px;
    margin-left: 4px;
    overflow: hidden;
    border-radius: 24px;

    @include mobile {
      width: 100%;
      height: 164px;
      margin-top: 4px;
      margin-right: 4px;
      border-radius: $header-radius;
    }

    @include tablet-lg-only {
      width: 280px;
      height: 192px;
    }

    @include desktop-sm-only {
      width: 300px;
      height: 208px;
    }
  }

  &__image {
    width: 100%;
    height: 100%;
    border-radius: 24px;
    object-fit: cover;
    transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);
    transform-origin: center;

    @include mobile {
      border-radius: $header-radius;
    }
  }

  &__image-date {
    position: absolute;
    z-index: 1;
    top: 16px;
    left: 16px;
    @include font-onest-medium(14px, 14px);
    letter-spacing: 4%;
    color: $color-text-white;
    padding: 8px 15px;
    border-radius: $radius-lg;
    background-color: $color-brand-purple;
    opacity: 0.8;
  }

  &__content {
    flex: 1;
    align-self: stretch;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-top: 20px;
    margin-left: 24px;
    margin-bottom: 16px;

    @include mobile {
      margin-top: 16px;
      margin-left: 8px;
    }

    @include tablet-lg-only {
      margin-top: 16px;
      margin-left: 20px;
    }
  }

  &__title {
    @include font-unbounded(24px, 32px);
    color: $color-text-primary;
    transition: color 0.28s ease;

    @include mobile {
      font-size: 15px;
      line-height: 16px;
    }

    @include tablet-lg-only {
      font-size: 20px;
      line-height: 28px;
    }

    @include desktop-sm-only {
      font-size: 22px;
      line-height: 30px;
    }
  }

  &__tags {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;

    @include mobile {
      margin-top: 16px;
    }
  }

  &__tag {
    @include tag-base;

    &--media {
      border: 1px solid $color-brand-purple;
      color: $color-brand-purple;
    }
  }

  &__tag-badge {
    @include tag-base;
    border: 1px solid $color-brand-red;
  }

  &__tag-badge-text {
    color: $color-brand-red;
    @include font-onest-regular(14px, 18px);
  }

  &__arrow {
    position: absolute;
    right: 0;
    bottom: 150px;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 76px;
    height: 76px;
    border-radius: $radius-xxl;
    background: $color-bg-white;
    box-shadow: $shadow-arrow;
    transition: box-shadow 0.35s ease, transform 0.35s ease;
    cursor: pointer;

    @include mobile {
      right: 0;
      bottom: 0;
      width: 48px;
      height: 48px;
      border-radius: $header-radius;
    }

    @include tablet-lg-only {
      bottom: 130px;
      width: 64px;
      height: 64px;
      border-radius: 20px;
    }

    @include desktop-sm-only {
      top: 5px;
    }
  }

  &__arrow-icon {
    @include mobile {
      width: 20px;
      height: 20px;
      transform: rotate(-45deg);
    }

    @include tablet-lg-only {
      width: 30px;
      height: 30px;
    }
  }
}
</style>