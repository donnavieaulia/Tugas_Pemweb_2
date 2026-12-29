# Tugas ExpressJS × PostgreSQL + Prisma – API Daftar Produk

Lanjutan tugas Week 9 menggunakan ExpressJS, PostgreSQL, dan Prisma ORM. Penyimpanan array in-memory diganti dengan database PostgreSQL sehingga data tetap tersimpan meskipun server Express di-restart.

## Struktur Proyek

```
├── docker-compose.yml               # PostgreSQL lokal (port 5433)
├── prisma.config.js                 # Konfigurasi Prisma CLI & datasource
├── prisma/
│   ├── schema.prisma                # Model Product (tabel products)
│   ├── seed.js                      # Data awal (Buku, Pulpen)
│   └── migrations/                  # Riwayat migrasi database
├── src/
│   ├── lib/prisma.js                # Instance PrismaClient + adapter-pg
│   ├── data/productStore.js         # Query CRUD Prisma ke tabel products
│   ├── controllers/productController.js  # Logika & validasi endpoint
│   ├── routes/productRoutes.js      # Definisi route /products
│   ├── middlewares/errorHandler.js  # 404 route & error handler
│   ├── app.js                       # Konfigurasi Express
│   └── server.js                    # Entry point + graceful shutdown
├── .env.example                     # Contoh environment variables
└── package.json
```

## Cara Menjalankan

1. **Salin file environment** (jika belum ada `.env`):
   ```bash
   cp .env.example .env
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Jalankan PostgreSQL via Docker**:
   ```bash
   docker compose up -d
   ```

4. **Jalankan migrasi & seed database**:
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

5. **Jalankan server Express**:
   ```bash
   npm start
   ```
   Server berjalan di `http://localhost:3005` (sesuai `PORT` di `.env`).

6. **Buka Prisma Studio** (opsional, untuk melihat/screenshot isi database):
   ```bash
   npx prisma studio
   ```

## Daftar Endpoint

| Method | Endpoint        | Keterangan                                    | Status        |
|--------|-----------------|-----------------------------------------------|---------------|
| GET    | /products       | Ambil seluruh produk                          | 200           |
| GET    | /products/:id   | Ambil produk berdasarkan id                   | 200 / 400 / 404 |
| POST   | /products       | Tambah produk (`name`, `price`)               | 201 / 400     |
| PUT    | /products       | Update produk (`id`, `name`, `price` di body) | 200 / 400 / 404 |
| PUT    | /products/:id   | Update produk (`id` di URL, `name`, `price`)  | 200 / 400 / 404 |
| DELETE | /products/:id   | Hapus produk berdasarkan id                   | 200 / 400 / 404 |

## Contoh Pengujian (`curl`)

```bash
# 1. GET semua produk -> 200
curl -i http://localhost:3005/products

# 2. POST produk baru -> 201
curl -i -X POST http://localhost:3005/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Penggaris","price":3000}'

# 3. POST validasi gagal -> 400
curl -i -X POST http://localhost:3005/products \
  -H "Content-Type: application/json" \
  -d '{"name":"","price":-100}'

# 4. PUT update produk (body berisi id, name, price) -> 200
curl -i -X PUT http://localhost:3005/products \
  -H "Content-Type: application/json" \
  -d '{"id":3,"name":"Penggaris Besi","price":7500}'

# 5. DELETE produk berdasarkan id -> 200
curl -i -X DELETE http://localhost:3005/products/3

# 6. GET/PUT/DELETE id tidak ada -> 404
curl -i http://localhost:3005/products/999
```
