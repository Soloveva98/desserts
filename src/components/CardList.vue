<script setup lang="ts">
import { getCurrentInstance } from 'vue';

import Card from './Card.vue';
import type { Item } from '../types.ts';

defineProps<{
  items: Item[];
}>();

const emit = defineEmits<{
  addToFavorite: [item: Item];
  addToCart: [item: Item];
}>();

const instance = getCurrentInstance();
const hasFavorite = !!instance?.vnode.props?.onAddToFavorite;
const hasCart = !!instance?.vnode.props?.onAddToCart;
</script>

<template>
  <div class="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 min-[460px]:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4" v-auto-animate>
    <Card
      v-for="item in items"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :image-url="item.imageUrl"
      :price="item.price"
      :is-added="item.isAdded ?? false"
      :is-favorite="item.isFavorite ?? false"
      :on-click-add="hasCart ? () => emit('addToCart', item) : undefined"
      :on-click-favorite="hasFavorite ? () => emit('addToFavorite', item) : undefined"
    />
  </div>
</template>
