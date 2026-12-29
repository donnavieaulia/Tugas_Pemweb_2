import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL wajib diisi di file .env');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        { name: 'Buku', price: 15000 },
        { name: 'Pulpen', price: 5000 },
      ],
    });
    console.log('Seed awal berhasil: Buku dan Pulpen ditambahkan.');
  } else {
    console.log(`Database sudah berisi ${count} produk, seed dilewati.`);
  }
}

main()
  .catch((err) => {
    console.error('Gagal menjalankan seed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
