<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";
import { useRoute } from "vue-router";

import AppHeader from "../../components/AppHeader/AppHeader.vue";
import MobileStickyHeader from "../../components/MobileStickyHeader/MobileStickyHeader.vue";
import NewsBreadcrumb from "../../components/NewsCard/NewsBreadcrumb.vue";
import NewsTag from "../../components/NewsCard/NewsTag.vue";
import NewsExitButton from "../../components/NewsCard/NewsExitButton.vue";
import NewsNextArticle from "../../components/NewsNextArtilcle/NewsNextArticle.vue";
import MobileBottomBar from "../../components/MobileBottomBar/MobileBottomBar.vue";
import { useNewsApi } from "../../composables/useNewsApi";
import type { NewsItem } from "../../types/news";

const route = useRoute();
const { fetchNews } = useNewsApi();

const isScrolled = ref(false);
const showMobileStickyHeader = ref(false);

const newsContainer = ref<HTMLElement | null>(null);
const newsTitle = ref<HTMLElement | null>(null);

const slug = computed(() => route.params.slug as string);

const ARTICLE_TITLE = ref("Загрузка...");
const ARTICLE_DATE = ref("");
const ARTICLE_TAGS = ref<Array<any> | null>(null);
const ARTICLE_NEXT = ref<any | null>(null);
const isLoading = ref(false);

const handleScroll = (): void => {
  if (newsContainer.value) {
    isScrolled.value = newsContainer.value.scrollTop > 10;
  }

  if (newsTitle.value) {
    const rect = newsTitle.value.getBoundingClientRect();
    showMobileStickyHeader.value = rect.bottom <= 70;
  }
};

onMounted(() => {
  newsContainer.value?.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  newsContainer.value?.removeEventListener("scroll", handleScroll);
});

(async () => {
  isLoading.value = true;
  const data: NewsItem | null = await fetchNews(slug.value as string);
  if (data) {
    ARTICLE_TITLE.value = data.title;
    ARTICLE_DATE.value = data.date;
    ARTICLE_TAGS.value = data.tags;
    ARTICLE_NEXT.value = data.next;

    console.log("fetched news^", data.next);
  }
  isLoading.value = false;
})();

const handleOpenNext = async (nextSlug: string) => {

  console.log("след новость: ", nextSlug);

  isLoading.value = true;
  const data = await fetchNews(nextSlug);
  if (data) {
    ARTICLE_TITLE.value = data.title;
    ARTICLE_DATE.value = data.date;
    ARTICLE_TAGS.value = data.tags;
    ARTICLE_NEXT.value = data.next;
    try {
      history.pushState({}, "", `/news/${nextSlug}`);
    } catch (e) {}
  }
  isLoading.value = false;
};
</script>

<template>
  <section class="news-page">
    <div class="news-page__container">
      <AppHeader />

      <MobileStickyHeader :visible="showMobileStickyHeader" />

      <main
        ref="newsContainer"
        class="news-popup"
        :class="{ 'news-popup--scrolled': isScrolled }"
      >
        <div class="news-popup__inner">
          <NewsExitButton />

          <NewsBreadcrumb :article-title="ARTICLE_TITLE" />

          <NewsTag class="news-popup__tags" :tags="ARTICLE_TAGS" />

          <h1 ref="newsTitle" class="news-popup__title">
            <template v-if="!isLoading">{{ ARTICLE_TITLE }}</template>
            <template v-else
              ><span
                class="news-popup__skeleton news-popup__skeleton--title"
              ></span
            ></template>
          </h1>

          <p class="news-popup__date">
            <template v-if="!isLoading">{{ ARTICLE_DATE }}</template>
            <template v-else
              ><span
                class="news-popup__skeleton news-popup__skeleton--date"
              ></span
            ></template>
          </p>

          <template v-if="!isLoading">
            <NewsNextArticle :next-news="ARTICLE_NEXT" @open="handleOpenNext" />
          </template>
          <template v-else>
            <div class="news-popup__skeleton-card">
              <div class="news-popup__skeleton-img"></div>
              <div class="news-popup__skeleton-content">
                <div
                  class="news-popup__skeleton-line news-popup__skeleton-line--short"
                ></div>
                <div
                  class="news-popup__skeleton-line news-popup__skeleton-line--long"
                ></div>
              </div>
            </div>
          </template>
        </div>
      </main>

      <MobileBottomBar />
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.news-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;

  &__container {
    max-width: $container-max-width;
    margin: 0 auto;
    padding-inline: $container-padding;
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;

    @include mobile {
      max-width: 100%;
      padding-inline: $container-padding-mobile;
    }

    @include tablet-lg-only {
      padding-inline: $container-padding-tablet;
    }
  }
}

.news-popup {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: $color-bg-white;
  border-top-left-radius: $header-radius;
  border-top-right-radius: $header-radius;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 0;
  @include scrollbar-hidden;
  transition: box-shadow 0.3s ease;

  &--scrolled {
    box-shadow: $shadow-scrolled;
  }

  &__inner {
    max-width: $content-max-width;
    width: 100%;
    display: flex;
    flex-direction: column;
    flex: 1;

    @include mobile {
      max-width: 100%;
      padding-inline: 20px;
    }

    @include tablet-lg-only {
      max-width: 100%;
      padding-inline: 24px;
    }

    @include desktop-sm-only {
      max-width: 920px;
    }
  }

  &__tags {
    margin-top: 32px;
  }

  &__title {
    margin-top: 16px;
    @include font-unbounded(48px, 56px);
    color: $color-text-primary;

    @include mobile {
      font-size: 24px;
      line-height: 24px;
    }

    @include tablet-lg-only {
      font-size: 36px;
      line-height: 44px;
    }

    @include desktop-sm-only {
      font-size: 42px;
      line-height: 50px;
    }
  }

  &__date {
    margin-top: 16px;
    @include font-onest-medium(16px, 16px);
    letter-spacing: 4%;
    color: $color-text-muted;
    text-decoration: underline;
    text-underline-offset: 4px;

    @include mobile {
      font-size: 12px;
      line-height: 12px;
    }

    @include tablet-lg-only {
      font-size: 14px;
      line-height: 16px;
    }

    @include desktop-sm-only {
      font-size: 16px;
      line-height: 16px;
    }
  }
}

.news-popup {
  &__skeleton {
    display: inline-block;
    background: linear-gradient(90deg, #f0f0f0 25%, #e6e6e6 37%, #f0f0f0 63%);
    background-size: 400% 100%;
    animation: shimmer 1.2s linear infinite;
    border-radius: 6px;
  }

  &__skeleton--title {
    width: 60%;
    height: 48px;
    display: inline-block;
  }
  &__skeleton--date {
    width: 80px;
    height: 16px;
    display: inline-block;
  }

  &__skeleton-card {
    display: flex;
    align-items: center;
    gap: 16px;
    background: #f3f3f3;
    padding: 16px;
    border-radius: 12px;
  }
  &__skeleton-img {
    width: 160px;
    height: 120px;
    border-radius: 12px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e6e6e6 37%, #f0f0f0 63%);
    background-size: 400% 100%;
    animation: shimmer 1.2s linear infinite;
  }
  &__skeleton-content {
    flex: 1;
  }
  &__skeleton-line {
    height: 18px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e6e6e6 37%, #f0f0f0 63%);
    background-size: 400% 100%;
    animation: shimmer 1.2s linear infinite;
    border-radius: 6px;
    margin: 8px 0;
  }
  &__skeleton-line--short {
    width: 40%;
  }
  &__skeleton-line--long {
    width: 70%;
  }
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>

<style scoped>
.skeleton {
  display: inline-block;
  background: #e9e9e9;
  border-radius: 6px;
}
.title-skel {
  width: 60%;
  height: 48px;
}
.date-skel {
  width: 80px;
  height: 16px;
  display: inline-block;
}
.skeleton-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f3f3f3;
  padding: 16px;
  border-radius: 12px;
}
.skeleton-img {
  width: 160px;
  height: 120px;
  border-radius: 12px;
  background: #e6e6e6;
}
.text-skel {
  height: 18px;
  background: #e6e6e6;
  border-radius: 6px;
  margin: 8px 0;
}
.text-skel.short {
  width: 40%;
}
.text-skel.long {
  width: 70%;
}
</style>
