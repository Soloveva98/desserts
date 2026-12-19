<script setup lang="ts">
import { onMounted, ref } from 'vue';
import axios from 'axios';

import type { Favorite, Item } from '@/types';
import CardList from '@/components/CardList.vue';

const favorites = ref<Item[]>([]);

onMounted(async () => {
  try {
    const { data } = await axios.get('/api/favorites?_relations=items');
    favorites.value = data.map((obj: Favorite) => obj.item);
  } catch (error) {
    console.log(error);
  }
});
</script>

<template>
  <h2 class="text-3xl font-bold mb-8 max-sm:text-2xl max-[460px]:text-xl">Мои закладки</h2>
  <CardList :items="favorites" />
</template>
