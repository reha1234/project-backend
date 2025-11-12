import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Tambahkan supplier demo
  const supplier = await prisma.supplier.upsert({
    where: { username: "supplier1" },
    update: {},
    create: {
      username: "supplier1",
      password: "password123", // untuk demo, bisa di-hash jika produksi
    },
  });

  // Tambahkan product demo
  const product = await prisma.product.create({
    data: {
      name: "Produk Demo",
      image: "demo.jpg",
    },
  });

  console.log({ supplier, product });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
