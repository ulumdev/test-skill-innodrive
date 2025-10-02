import type { Product, PaginatedResponse } from "src/types/product";

// generate data dummy products
const seed: Product[] = Array.from({ length: 50 }).map((_, index) => {
  const idx = index + 1;
  return {
    id: `P${idx.toString().padStart(4, "0")}`,
    nama: `Product ${idx}`,
    jenis: idx % 3 === 0 ? "Elektronik" : idx % 3 === 1 ? "Makanan" : "Pakaian",
    kelompok: idx % 2 === 0 ? "A" : "B",
    merek: idx % 5 === 0 ? "Merek X" : "Merek Y",
    satuan: "pcs",
    subJenis: `SubJenis ${(idx % 4) + 1}`,
    harga: 10000 + idx * 150,
    garansi: idx % 2 === 0 ? "1 Tahun" : "Tidak ada",
    deskripsi: `Deskripsi singkat untuk Product ${idx}`,
  };
});

export const fetchProducts = async (params: {
  page?: number;
  limit?: number;
  q?: string;
  jenis?: string | null;
  kelompok?: string | null;
}): Promise<PaginatedResponse<Product>> => {
  const page = params.page ?? 1;
  const limit = params.limit ?? 10;
  const q = (params.q ?? "").trim().toLowerCase();
  const jenis = params.jenis ?? null;
  const kelompok = params.kelompok ?? null;

  let filtered = seed.slice();

  if (q) {
    filtered = filtered.filter(
      (p) =>
        p.nama.toLowerCase().includes(q) ||
        p.merek.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
    );
  }

  if (jenis) {
    filtered = filtered.filter((p) => p.jenis === jenis);
  }

  if (kelompok) {
    filtered = filtered.filter((p) => p.kelompok === kelompok);
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  await new Promise((r) => setTimeout(r, 150));

  return { data, page, limit, total };
};

export const fetchProductById = async (id: string): Promise<Product | null> => {
  const productFound = seed.find((p) => p.id === id) || null;
  await new Promise((r) => setTimeout(r, 100));
  return productFound;
};
