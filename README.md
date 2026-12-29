# Tugas ExpressJS – API Daftar Produk

API sederhana menggunakan ExpressJS. Data disimpan di array (in-memory), tanpa database.

## Struktur Proyek

```
src/
├── data/productStore.js          # data array + fungsi akses data
├── controllers/productController.js  # logika tiap endpoint
├── routes/productRoutes.js       # definisi route /products
├── middlewares/errorHandler.js   # 404 route & error handler
├── app.js                        # konfigurasi express
└── server.js                     # entry point (listen port)
```

## Cara Menjalankan

```bash
npm install
npm start
```

Server berjalan di `http://localhost:3000` (bisa diganti lewat env `PORT`).

## Daftar Endpoint

| Method | Endpoint        | Keterangan                       | Status        |
|--------|-----------------|----------------------------------|---------------|
| GET    | /products       | Ambil seluruh produk             | 200           |
| GET    | /products/:id   | Ambil produk berdasarkan id      | 200 / 404     |
| POST   | /products       | Tambah produk (`name`, `price`)  | 201 / 400     |

## Contoh Pengujian (curl)

```bash
# GET semua produk -> 200
curl -i http://localhost:3000/products

# GET produk id 1 -> 200
curl -i http://localhost:3000/products/1

# GET produk tidak ada -> 404
curl -i http://localhost:3000/products/999

# POST produk baru -> 201
curl -i -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Penggaris","price":3000}'
```

## Hasil Pengujian

```
GET  /products      -> 200 [{"id":1,"name":"Buku","price":15000},{"id":2,"name":"Pulpen","price":5000}]
GET  /products/1    -> 200 {"id":1,"name":"Buku","price":15000}
GET  /products/999  -> 404 {"message":"Produk tidak ditemukan"}
POST /products      -> 201 {"id":3,"name":"Penggaris","price":3000}
```
