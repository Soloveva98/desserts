<script setup lang="ts">
import { ref, provide, watch, computed } from 'vue';

import Header from './components/Header.vue';
import Drawer from './components/Drawer.vue';
import type { Item } from './types.ts';
import { cartKey } from './types.ts';

// Cart start
const isDrawerOpen = ref(false);
const cart = ref<Item[]>([]);
const totalPrice = computed(() => cart.value.reduce((total, item) => total + item.price, 0));
const vatPrice = computed(() => totalPrice.value * 0.5);

const closeDrawer = () => {
  isDrawerOpen.value = false;
};

const openDrawer = () => {
  isDrawerOpen.value = true;
};

const addToCart = (item: Item) => {
  cart.value.push(item);
  item.isAdded = true;
};

const removeFromCart = (item: Item) => {
  cart.value.splice(cart.value.indexOf(item), 1);
  item.isAdded = false;
};

watch(
  cart,
  () => {
    localStorage.setItem('cart', JSON.stringify(cart.value));
  },
  { deep: true }
);

provide(cartKey, {
  cart,
  totalPrice,
  vatPrice,
  closeDrawer,
  openDrawer,
  addToCart,
  removeFromCart
});
// Cart end
</script>

<template>
  <Drawer v-if="isDrawerOpen" />

  <div
    class="max-w-[1080px] w-full m-auto bg-white rounded-[20px] shadow-xl mt-13 mb-10 max-[991px]:mt-2 max-[991px]:mb-2"
  >
    <Header :total-price="totalPrice" @open-drawer="openDrawer" />

    <div class="p-10 max-md:p-6 max-sm:p-4">
      <router-view></router-view>
    </div>
  </div>
</template>

<style></style>
