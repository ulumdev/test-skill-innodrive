<template>
  <div class="product-detail-anchor">
    <q-card>
      <q-card-section>
        <div class="row items-start q-gutters-md">
          <div class="col-3">
            <q-img :src="imageUrl" style="max-width:100%; height: auto;" class="q-mr-lg" />
          </div>
          <div class="col">
            <div class="text-h6">{{ product.nama }}</div>
            <div class="text-subtitle2 q-mt-xs">ID: {{ product.id }}</div>
            <div class="q-mt-sm">{{ product.deskripsi }}</div>
          </div>
        </div>
      </q-card-section>


      <q-separator />


      <q-tabs v-model="tab" class="text-primary" align="left" dense>
        <q-tab name="basic" label="Informasi Dasar" />
        <q-tab name="detail" label="Detail Produk" />
        <q-tab name="price" label="Harga & Garansi" />
      </q-tabs>


      <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="basic">
          <q-card-section>
            <div class="row">
              <div class="col-6"><strong>Jenis:</strong> {{ product.jenis }}</div>
              <div class="col-6"><strong>Kelompok:</strong> {{ product.kelompok }}</div>
            </div>
            <div class="row q-mt-sm">
              <div class="col-6"><strong>Merek:</strong> {{ product.merek }}</div>
              <div class="col-6"><strong>Satuan:</strong> {{ product.satuan }}</div>
            </div>
            <div class="q-mt-sm"><strong>Sub Jenis:</strong> {{ product.subJenis }}</div>
          </q-card-section>
        </q-tab-panel>


        <q-tab-panel name="detail">
          <q-card-section>
            <div>Placeholder: spesifikasi teknis, atribut tambahan, dsb.</div>
          </q-card-section>
        </q-tab-panel>


        <q-tab-panel name="price">
          <q-card-section>
            <div><strong>Harga:</strong> {{ product.harga }}</div>
            <div><strong>Garansi:</strong> {{ product.garansi }}</div>
          </q-card-section>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import type { Product } from 'src/types/product';
import { computed, ref } from 'vue';


const props = defineProps<{ product: Product }>();
const tab = ref('basic');
const imageUrl = computed(() => `https://picsum.photos/seed/${props.product.id}/600/400`);
</script>
