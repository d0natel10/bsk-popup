<script setup lang="ts">
</script>

<template>
  <div class="header-wrap">
    <header class="header">
      <h1 class="header__logo">БСК</h1>

      <nav class="header__nav">
        <span class="header__nav-objects">Объекты</span>
        <ul class="header__nav-list">
          <li class="header__nav-item">Квартиры</li>
          <li class="header__nav-item">
            <div class="header__divider"></div>
          </li>
          <li class="header__nav-item header__nav-item--no-underline">
            <div class="header__nav-mortgage">
              <p>Ипотека от</p>
              <span class="header__nav-mortgage-rate">4%</span>
            </div>
          </li>
          <li class="header__nav-item">
            <div class="header__divider"></div>
          </li>
          <li class="header__nav-item">Новости</li>
          <li class="header__nav-item">
            <div class="header__divider"></div>
          </li>
          <li class="header__nav-item">Контакты</li>
        </ul>

        <button class="header__burger">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div class="header__contact">
        <img
          class="header__contact-icon"
          src="/images/icon-phone.png"
          alt="phone icon"
          loading="lazy"
        />
        <span class="header__contact-phone">+7 (495) 123-45-67</span>
      </div>
    </header>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.header-wrap {
  display: flex;
  align-items: center;
  background-color: $color-bg-white;
  border-radius: $header-radius;
  margin-top: $header-margin;
  margin-bottom: $header-margin;
  padding-inline: $container-padding;
  height: $header-height;
  flex-shrink: 0;
  z-index: 100;

  @include mobile {
    border-radius: $header-radius;
    margin-top: $header-margin-mobile;
    margin-bottom: $header-margin-mobile;
    padding-inline: 20px;
    height: $header-height-mobile;
  }

  @include tablet-lg-only {
    padding-inline: $container-padding-tablet;
    height: $header-height-tablet;
  }
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  &__logo {
    @include font-unbounded(27px, 1, 900);
    color: $color-text-primary;
    cursor: pointer;

    @include tablet-lg-only {
      font-size: 24px;
    }
  }

  &__nav {
    display: flex;
    align-items: center;
    justify-content: center;

    @include mobile {
      display: none;
    }

    @media (max-width: #{$bp-tablet}) {
      display: none;
    }
  }

  &__nav-objects {
    @include font-onest-regular(15px, 20px);
    color: $color-text-white;
    background-color: $color-brand-red;
    padding: 5px 12px;
    border-radius: $radius-md;
    margin-right: 16px;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
    cursor: pointer;

    &:hover {
      box-shadow: $shadow-brand;
    }

    @include tablet-lg-only {
      font-size: 14px;
      line-height: 18px;
      padding: 4px 10px;
      margin-right: 12px;
    }
  }

  &__nav-list {
    display: flex;
    align-items: center;
    gap: 10px;

    @include tablet-lg-only {
      gap: 8px;
    }
  }

  &__nav-item {
    position: relative;
    cursor: pointer;
    @include font-onest-regular(15px, 20px);
    color: $color-text-primary;

    &::after {
      @include gradient-underline;
    }

    &:hover::after {
      opacity: 1;
    }

    &--no-underline::after {
      display: none;
    }

    @include tablet-lg-only {
      font-size: 14px;
      line-height: 18px;
    }
  }

  &__nav-mortgage {
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;

    p {
      position: relative;

      &::after {
        @include gradient-underline;
      }
    }

    &:hover p::after {
      opacity: 1;
    }
  }

  &__nav-mortgage-rate {
    line-height: 100%;
    color: $color-text-white;
    font-weight: 900;
    padding: 5px 8px;
    background: $gradient-brand;
    border-radius: $radius-sm;
  }

  &__divider {
    width: 2px;
    height: 22px;
    background-color: $color-divider;
  }

  &__contact {
    display: flex;
    align-items: center;
    gap: 4px;
    @include font-onest-regular(15px, 20px);
    color: $color-text-primary;
    transition: color 0.4s;
    cursor: pointer;

    &:hover {
      color: $color-brand-red-hover;
    }

    @include tablet-lg-only {
      font-size: 14px;
    }
  }

  &__contact-icon {
    display: block;
  }

  &__burger {
    width: 40px;
    height: 40px;
    background: transparent;
    border: none;
    cursor: pointer;
    margin-left: 16px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2.44px;

    span {
      display: block;
      height: 2px;
      background: $gradient-brand;
      border-radius: 999px;
      transition: all 0.3s ease;
    }

    span:nth-child(1) {
      width: 12px;
      margin-left: 2px;
    }

    span:nth-child(2) {
      width: 24px;
    }

    span:nth-child(3) {
      width: 12px;
      margin-left: 10px;
    }

    &:hover span:nth-child(1) {
      transform: translateX(-3px);
    }

    &:hover span:nth-child(3) {
      transform: translateX(3px);
    }

    @include tablet-lg-only {
      width: 38px;
      height: 38px;
      margin-left: 12px;
    }
  }
}
</style>