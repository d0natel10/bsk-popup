<script setup lang="ts">
</script>

<template>
  <div class="bottom-bar">
    <button class="bottom-bar__btn bottom-bar__btn--menu">
      <svg
        class="bottom-bar__icon"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M27.3834 20.7141H14.05"
          stroke="#CA2250"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M4.71252 11.3804H18.0458"
          stroke="#CA2250"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M29.4271 16.095L2.76044 16.095"
          stroke="#CA2250"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M29.4271 16.095L2.76044 16.095"
          stroke="#CA2250"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
      <span>Меню</span>
    </button>

    <button class="bottom-bar__btn bottom-bar__btn--catalog">
      <span>Каталог</span>
      <svg
        class="bottom-bar__icon"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21.0641 18.2315C20.6489 18.2883 20.2248 18.3338 19.8006 18.3792V22.1817H17.5949C17.246 22.1817 16.9632 22.4645 16.9632 22.8134C16.9632 23.1623 17.246 23.4451 17.5949 23.4451H20.4323C20.7812 23.4451 21.0641 23.1623 21.0641 22.8134V18.2315Z"
          fill="white"
        />
        <path
          d="M10.7027 8.11816H4.63172C4.28283 8.11816 4 8.40099 4 8.74988V22.8134C4 23.1623 4.28283 23.4451 4.63172 23.4451H14.0142C14.1771 23.4451 14.3338 23.3822 14.4514 23.2694L16.2754 21.5205C16.5273 21.279 16.5357 20.8791 16.2942 20.6273C16.0528 20.3754 15.6529 20.367 15.401 20.6085L13.7603 22.1817H5.26344V17.4771H7.00844L7.00844 18.3011C7.00844 18.65 7.29128 18.9328 7.64016 18.9328C7.98905 18.9328 8.27188 18.65 8.27188 18.3011V15.1425C8.27188 14.7936 7.98905 14.5108 7.64016 14.5108C7.29128 14.5108 7.00844 14.7936 7.00844 15.1425L7.00844 16.2137H5.26344V9.3816H10.379C10.4817 8.95993 10.5874 8.53559 10.7027 8.11816Z"
          fill="white"
        />
        <path
          d="M19.7963 17.4802L25.507 23.0207C25.507 23.0207 26.427 23.8868 27.6009 22.8304C28.5526 21.9738 27.8547 21.022 27.8547 21.022L22.0049 15.2796M22.9055 12.0119C22.9055 15.5162 20.0788 18.357 16.592 18.357C13.1052 18.357 10.2786 15.5162 10.2786 12.0119C10.2786 8.50756 13.1052 5.66675 16.592 5.66675C20.0788 5.66675 22.9055 8.50756 22.9055 12.0119Z"
          stroke="white"
          stroke-width="1.6"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/base/variables" as *;
@use "@/assets/styles/base/mixins" as *;

.bottom-bar {
  display: flex;
  gap: 0;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 56px;
  z-index: 1000;

  @include tablet-up {
    display: none !important;
  }

  &__btn {
    flex: 1 1 50%;
    min-width: 0;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: none;
    background: $color-bg-white;
    cursor: pointer;
    @include font-onest-medium(12px, 12px);
    letter-spacing: 4%;
    text-transform: uppercase;
    color: $color-brand-red;
    transition: background-color 0.3s ease;

    &--menu {
      border-radius: $header-radius 0 0 0;
    }

    &--catalog {
      margin-left: -1px;
      background-image: url("/images/BG.png");
      color: $color-text-white;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      padding: 0;
      border-radius: 0 $header-radius 0 0;
    }
  }

  &__icon {
    width: 32px;
    height: 32px;
    stroke: currentColor;
  }
}
</style>