<script setup lang="ts">
import { inject } from 'vue';

import { cartKey } from '@/types.ts';

const { closeDrawer } = inject(cartKey) ?? {};
</script>

<template>
  <div class="flex items-center gap-5 mb-8">
    <svg
      class="opacity-30 cursor-pointer rotate-180 hover:opacity-100 transition hover:-translate-x-1"
      width="16"
      height="14"
      viewBox="0 0 16 14"
      fill="none"
      @click="closeDrawer"
    >
      <path
        d="M1 7H14.7143"
        stroke="black"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.71436 1L14.7144 7L8.71436 13"
        stroke="black"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>

    <h2 class="text-xl font-bold">Корзина</h2>
  </div>
</template>
