<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <div class="col">
        <div class="h5">Data Barang</div>
        <div class="text-subtitle2">Daftar Produk - klik untuk melihat detail</div>
      </div>
    </div>

    <product-table @row-clicked="onRowClicked" />

    <product-detail v-if="selectedProduct" :product="selectedProduct" />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ProductTable from 'src/components/ProductTable.vue';
import ProductDetail from 'src/components/ProductDetail.vue';
import type { Product } from 'src/types/product';

const selectedProduct = ref<Product | null>(null);
function onRowClicked(product: Product) {
  selectedProduct.value = product;
  setTimeout(() => {
    const el = document.querySelector('.product-detail-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 100);
}

</script>
