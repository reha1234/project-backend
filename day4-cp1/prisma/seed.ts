import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Hapus semua data sebelumnya
  await prisma.user.deleteMany();
  console.log("🧹 Semua data user dihapus");

  // Tambah data user baru
  const users = await prisma.user.createMany({
    data: [
      {
        name: "Mahmuda Areha",
        email: "mahmuda@example.com",
        points: 100,
      },
      {
        name: "Alice",
        email: "alice@example.com",
        points: 50,
      },
      {
        name: "Bob",
        email: "bob@example.com",
        points: 200,
      },
    ],
  });

  console.log(`✅ Berhasil menambahkan ${users.count} user`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
