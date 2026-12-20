<script setup lang="ts">
defineProps<{
  id: number;
  title: string;
  imageUrl: string;
  price: number;
  isFavorite: boolean;
  isAdded: boolean;
  onClickFavorite?: () => void;
  onClickAdd?: () => void;
}>();

const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
  <div
    class="flex flex-col relative bg-white border border-slate-100 rounded-3xl p-7 cursor-pointer hover:-translate-y-2 hover:shadow-xl transition max-[991px]:p-4"
  >
    <div class="flex-1">
      <img
        v-if="onClickFavorite"
        :src="`${baseUrl}${!isFavorite ? '/like-1.svg' : '/like-2.svg'}`"
        alt="Like 1"
        class="absolute top-8 left-8"
        @click="onClickFavorite"
      />
      <img :src="`${baseUrl}${imageUrl}`" alt="Dessert" class="max-[460px]:m-auto" />

      <p class="mt-2 text-[14px] leading-tight">{{ title }}</p>
    </div>

    <div class="flex justify-between items-end mt-5">
      <div class="flex flex-col gap-0 leading-tight">
        <span class="text-slate-400 text-[11px] uppercase">Цена: </span>
        <b class="text-[14px]">{{ price }} ₽</b>
      </div>

      <img
        v-if="onClickAdd"
        class="w-8 h-8"
        :src="`${baseUrl}${!isAdded ? '/plus.svg' : '/checked.svg'}`"
        alt="Plus"
        @click="onClickAdd"
      />
    </div>
  </div>
</template>
