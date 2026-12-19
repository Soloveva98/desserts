<script setup lang="ts">
defineProps<{
  totalPrice: number;
}>();

const emit = defineEmits<{
  openDrawer: [];
}>();
</script>

<template>
  <header class="flex items-center justify-between border-b border-slate-200 px-10 py-8 max-md:px-6 max-md:py-4 max-sm:flex-col max-sm:items-center max-sm:gap-3 max-sm:px-4">
    <router-link to="/">
      <div class="flex items-center gap-3">
          <img src="/logo2.svg" alt="Logo" class="w-13" />

        <div>
          <h2 class="text-xl font-bold uppercase">Vue Desserts</h2>
          <p class="text-slate-500 font-normal">Магазин лучших десертов</p>
        </div>
      </div>
    </router-link>

    <ul class="flex items-center gap-10">
      <li
        class="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black"
        @click="() => emit('openDrawer')"
      >
        <img src="/cart.svg" alt="Cart" />
        <b>{{ totalPrice }} руб.</b>
      </li>

      <router-link to="/favorites">
        <li class="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black">
          <img src="/heart.svg" alt="Heart" />
          <span>Закладки</span>
        </li>
      </router-link>

      <!-- <li class="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black">
        <img src="/profile.svg" alt="Profile" />
        <span>Профиль</span>
      </li> -->
    </ul>
  </header>
</template>
