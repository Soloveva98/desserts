<script setup lang="ts">
defineProps<{
  id: number;
  title: string;
  price: number;
  imageUrl: string;
}>();

const emit = defineEmits<{
  onClickRemove: [];
}>();

const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
  <div class="flex items-center border border-slate-200 p-4 rounded-xl gap-4">
    <img class="w-16 h-16" :src="`${baseUrl}${imageUrl}`" :alt="title" />

    <div class="flex flex-col w-full flex-1">
      <p>{{ title }}</p>

      <div class="flex justify-between mt-2">
        <b class="flex-1">{{ price }} ₽</b>
        <img
          @click="emit('onClickRemove')"
          class="opacity-40 hover:opacity-100 cursor-pointer transition"
          src="/close.svg"
        />
      </div>
    </div>
  </div>
</template>
