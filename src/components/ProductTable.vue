<template>
  <div>
    <div class="row q-gutter-md q-mb-md">
      <!-- Search -->
      <div class="col-12 col-md">
        <q-input dense debounce="300" v-model="q" placeholder="Cari ID / Nama / Merek"
          @update:model-value="onQueryChange" clearable class="full-width" />
      </div>

      <!-- Jenis -->
      <div class="col-12 col-md">
        <q-select dense v-model="jenis" :options="jenisOptions" label="Jenis" emit-value map-options
          @update:model-value="onFilterChange" class="full-width" />
      </div>

      <!-- Kelompok -->
      <div class="col-12 col-md">
        <q-select dense v-model="kelompok" :options="kelompokOptions" label="Kelompok" emit-value map-options
          @update:model-value="onFilterChange" class="full-width" />
      </div>

      <!-- Limit -->
      <div class="col-12 col-md">
        <q-select dense v-model.number="limit" :options="limitOptions" label="Per halaman" emit-value map-options
          @update:model-value="onLimitChange" class="full-width" />
      </div>
    </div>


    <!-- Tabel dengan expandable row -->
    <q-table :rows="rows" :columns="columns" row-key="id" flat bordered dense
      :pagination="{ page: page, rowsPerPage: 0 }" :rows-per-page-options="[0]" class="full-width">
      <!-- Tombol Expand/Collapse All -->
      <template v-slot:top-right>
        <q-btn dense color="primary" label="Expand All" class="q-mr-sm" no-caps @click="expandAll" />
        <q-btn dense color="negative" label="Collapse All" no-caps @click="collapseAll" />
      </template>
      <template v-slot:top-left>
        <div class="text-caption">Total Data: {{ total }}</div>
      </template>

      <template v-slot:body="props">
        <!-- Row utama -->
        <q-tr :props="props" @click="toggleExpand(props.row.id)">
          <q-td key="id">{{ props.row.id }}</q-td>
          <q-td key="nama">{{ props.row.nama }}</q-td>
          <q-td key="jenis">{{ props.row.jenis }}</q-td>
          <q-td key="kelompok">{{ props.row.kelompok }}</q-td>
          <q-td key="merek">{{ props.row.merek }}</q-td>
        </q-tr>

        <!-- Row detail -->
        <q-tr v-show="expandedRows.includes(props.row.id)">
          <q-td colspan="100%">
            <div class="row justify-between items-center q-mb-sm">
              <div class="text-h6">{{ props.row.nama }} - Detail</div>
              <q-btn dense flat round icon="close" color="negative" @click.stop="collapseRow(props.row.id)" />
            </div>
            <!-- pake ProductDetail biar seragam -->
            <ProductDetail :product="props.row" />
          </q-td>
        </q-tr>
      </template>


    </q-table>

    <!-- Pagination -->
    <div class="row items-center justify-end q-mt-md">
      <q-pagination v-model="page" :max="lastPage" :max-pages="5" boundary-numbers direction-links ellipses
        @update:model-value="onPageChange" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { fetchProducts } from 'src/services/productService';
import type { Product } from 'src/types/product';
import ProductDetail from './ProductDetail.vue';

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' as const },
  { name: 'nama', label: 'Nama', field: 'nama', align: 'left' as const },
  { name: 'jenis', label: 'Jenis', field: 'jenis', align: 'left' as const },
  { name: 'kelompok', label: 'Kelompok', field: 'kelompok', align: 'left' as const },
  { name: 'merek', label: 'Merek', field: 'merek', align: 'left' as const },
];

const jenisOptions = [
  { label: 'Semua', value: null },
  { label: 'Elektronik', value: 'Elektronik' },
  { label: 'Pakaian', value: 'Pakaian' },
  { label: 'Makanan', value: 'Makanan' },
];

const kelompokOptions = [
  { label: 'Semua', value: null },
  { label: 'A', value: 'A' },
  { label: 'B', value: 'B' },
];

const limitOptions = [
  { label: '5', value: 5 },
  { label: '10', value: 10 },
  { label: '20', value: 20 },
  { label: '50', value: 50 },
];

const q = ref('');
const jenis = ref<string | null>(null);
const kelompok = ref<string | null>(null);
const page = ref(1);
const limit = ref(10);
const total = ref(0);
const rows = ref<Product[]>([]);
const lastPage = ref(1);

// ✅ ganti single expand ke multiple expand
const expandedRows = ref<string[]>([]);

async function load() {
  const res = await fetchProducts({
    page: page.value,
    limit: limit.value,
    q: q.value,
    jenis: jenis.value,
    kelompok: kelompok.value
  });
  rows.value = res.data;
  total.value = res.total;
  lastPage.value = Math.max(1, Math.ceil(res.total / limit.value));
}

function toggleExpand(id: number | string) {
  const idStr = String(id);
  if (expandedRows.value.includes(idStr)) {
    expandedRows.value = expandedRows.value.filter(rowId => rowId !== idStr);
  } else {
    expandedRows.value.push(idStr);
  }
}


function collapseRow(id: number | string) {
  const idStr = String(id);
  expandedRows.value = expandedRows.value.filter(rowId => rowId !== idStr);
}

// ✅ tombol expand/collapse all
function expandAll() {
  expandedRows.value = rows.value.map(r => String(r.id));
}

function collapseAll() {
  expandedRows.value = [];
}


function onQueryChange() {
  page.value = 1;
  void load();
}
function onFilterChange() {
  page.value = 1;
  void load();
}
function onLimitChange() {
  page.value = 1;
  void load();
}
function onPageChange(newPage: number) {
  page.value = newPage;
  void load();
}

onMounted(() => {
  void load();
});
</script>
