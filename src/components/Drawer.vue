<script setup lang="ts">
import { ref, inject, computed } from 'vue';
import type { Ref } from 'vue';
import axios from 'axios';

import CartList from './CartList.vue';
import DrawerHead from './DrawerHead.vue';
import InfoBlock from './InfoBlock.vue';
import type { Order } from '@/types.ts';
import { cartKey } from '@/types.ts';

const { cart, closeDrawer, totalPrice, vatPrice } = inject(cartKey)!;

const isCreating = ref(false);
const orderId: Ref<number | null> = ref(null);
const cartIsEmpty = computed(() => cart.value.length === 0);
const buttonDisabled = computed(() => isCreating.value || cartIsEmpty.value);

const createOrder = async () => {
  try {
    isCreating.value = true;

    const { data } = await axios.post<Order>('/api/orders', {
      items: cart.value,
      totalPrice: totalPrice.value
    });

    cart.value = [];

    orderId.value = data.id;
  } catch (err) {
    console.log(err);
  } finally {
    isCreating.value = false;
  }
};
</script>

<template>
  <div @click="closeDrawer" class="fixed top-0 left-0 bg-black opacity-70 h-full w-full z-10"></div>
  <div class="flex flex-col bg-white w-96 h-full fixed right-0 top-0 z-20 p-8 max-[460px]:w-full max-[460px]:p-4">
    <DrawerHead />

    <div v-if="!totalPrice || orderId" class="flex h-full items-center">
      <InfoBlock
        v-if="!totalPrice && !orderId"
        title="Корзина пустая"
        image-url="/package-icon.png"
        description="Добавьте хотя бы пару десертов, чтобы сделать заказ"
      />

      <InfoBlock
        v-if="orderId"
        title="Заказ оформлен!"
        image-url="/order-success-icon.png"
        :description="`Ваш заказ №${orderId} скоро будет передан курьерской доставке`"
      />
    </div>

    <div v-else class="flex flex-col flex-1">
      <CartList />

      <div class="flex flex-col gap-4 mt-7">
        <div class="flex gap-2">
          <span>Итого:</span>
          <div class="flex-1 border-b border-dashed border-slate-300"></div>
          <b>{{ totalPrice }} ₽</b>
        </div>

        <div class="flex gap-2">
          <span>Налог 5%:</span>
          <div class="flex-1 border-b border-dashed border-slate-300"></div>
          <b>{{ vatPrice }} ₽</b>
        </div>

        <button
          :disabled="buttonDisabled"
          class="mt-4 bg-lime-500 w-full rounded-xl py-3 text-white hover:bg-lime-600 transition active:bg-lime-700 disabled:bg-slate-300 cursor-pointer"
          @click="createOrder"
        >
          Оформить заказ
        </button>
      </div>
    </div>
  </div>
</template>
