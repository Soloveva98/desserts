<script setup lang="ts">
import { ref, inject, reactive, watch, onMounted } from 'vue';
import axios from 'axios';
import debounce from 'lodash.debounce';

import CardList from '../components/CardList.vue';
import type { Item, Favorite, Filters, UrlParams } from '../types';
import { cartKey } from '../types';
import api from '@/api.ts';

const { cart, addToCart, removeFromCart } = inject(cartKey)!;

const items = ref<Item[]>([]);
const filters = reactive<Filters>({
  sortBy: '',
  query: ''
});

const onChangeSelect = (event: Event) => {
  filters.sortBy = (event.target as HTMLSelectElement).value;
};

const onSearch = debounce((event: Event) => {
  filters.query = (event.target as HTMLInputElement).value;
}, 300);

const addToFavorite = async (item: Item): Promise<void> => {
  try {
    if (!item.isFavorite) {
      const obj = {
        item_id: item.id
      };

      item.isFavorite = true;

      const { data } = await api.post<Favorite>('/favorites', obj);
      item.favoriteId = data.id;
    } else {
      item.isFavorite = false;
      await api.delete(`/favorites/${item.favoriteId}`);
      item.favoriteId = undefined;
    }
  } catch (err) {
    console.log(err);
  }
};

const onClickAddPlus = (item: Item) => {
  if (!item.isAdded) {
    addToCart(item);
  } else {
    removeFromCart(item);
  }
};

const fetchFavorites = async () => {
  try {
    const { data: favorites } = await api.get<Favorite[]>(`/favorites`);

    items.value = items.value.map((item) => {
      const favorite = favorites.find((favorite) => item.id === favorite.item_id);

      if (!favorite) {
        return item;
      }

      return {
        ...item,
        isFavorite: true,
        favoriteId: favorite.id
      };
    });
  } catch (err) {
    console.log(err);
  }
};

const fetchItems = async () => {
  try {
    const params: UrlParams = {
      sortBy: filters.sortBy
    };

    if (filters.query) {
      params.title = `*${filters.query}*`;
    }

    const { data } = await api.get<Item[]>(`/items`, {
      params
    });
    items.value = data.map((item) => ({
      ...item,
      isFavorite: false,
      favoriteId: undefined,
      isAdded: false
    }));
  } catch (err) {
    console.log(err);
  }
};

onMounted(async () => {
  const localCart = localStorage.getItem('cart');
  cart.value = localCart ? JSON.parse(localCart) : [];

  await fetchItems();
  await fetchFavorites();

  items.value = items.value.map((item) => ({
    ...item,
    isAdded: cart.value.some((cartItem) => cartItem.id === item.id)
  }));
});

watch(filters, fetchItems);
watch(cart, () => {
  items.value = items.value.map((item) => ({
    ...item,
    isAdded: false
  }));
});
</script>

<template>
  <img class="mb-9 rounded-[22px] max-sm:mb-6" src="/banner-2.png" alt="Info Banner" />

  <div
    class="flex justify-between items-center max-sm:items-start max-[460px]:flex-col max-[460px]:gap-3"
  >
    <h2 class="text-3xl font-bold mb-8 max-sm:text-2xl max-sm:mb-0 max-[460px]:text-xl">
      Все десерты
    </h2>

    <div class="flex gap-4 max-md:flex-col max-md:items-end max-md:gap-2 max-[460px]:w-full">
      <select
        @change="onChangeSelect"
        class="py-2 px-3 border rounded-lg border-gray-200 outline-none max-[460px]:w-full"
        name=""
        id=""
      >
        <option value="title">По названию</option>
        <option value="price">По цене (дешевые)</option>
        <option value="-price">По цене (дорогие)</option>
      </select>

      <div class="relative max-[460px]:w-full">
        <img class="absolute left-4 top-3.5" src="/search.svg" alt="" />
        <input
          type="text"
          placeholder="Поиск..."
          class="border border-gray-200 rounded-lg py-2 pl-11 pr-4 outline-none focus:border-gray-400 max-[460px]:w-full"
          @input="(e) => onSearch(e)"
        />
      </div>
    </div>
  </div>

  <div class="mt-5">
    <CardList :items="items" @add-to-favorite="addToFavorite" @add-to-cart="onClickAddPlus" />
  </div>
</template>
