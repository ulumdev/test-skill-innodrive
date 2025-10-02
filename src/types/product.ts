export interface Product {
  id: string;
  nama: string;
  jenis: string;
  kelompok: string;
  merek: string;
  satuan: string;
  subJenis: string;
  harga?: number;
  garansi?: string;
  deskripsi?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}
