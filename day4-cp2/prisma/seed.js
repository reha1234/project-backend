import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const suppliers = await prisma.supplier.createMany({
    data: [{ name: "PT Sumber Makmur" }, { name: "CV Berkah Abadi" }],
  });

  const product = await prisma.product.create({
    data: { name: "Keyboard Gaming", price: 250000 },
  });

  await prisma.stock.createMany({
    data: [
      { productId: 1, supplierId: 1, quantity: 10 },
      { productId: 1, supplierId: 2, quantity: 5 },
    ],
  });
}

main()
  .then(() => console.log("✅ Seed data berhasil"))
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
