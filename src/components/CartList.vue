<script setup lang="ts">
import { inject } from 'vue';

import CartItem from './CartItem.vue';
import { cartKey } from '@/types.ts';

const { cart, removeFromCart } = inject(cartKey)!;
</script>

<template>
  <div class="flex flex-col flex-1 gap-4" v-auto-animate>
    <CartItem
      v-for="item in cart"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :price="item.price"
      :image-url="item.imageUrl"
      @on-click-remove="() => removeFromCart(item)"
    />
  </div>
</template>
