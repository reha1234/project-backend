import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Hapus data lama (opsional)
  await prisma.user.deleteMany();

  // Buat beberapa user dummy
  const users = [
    { email: "user1@example.com", name: "User Satu" },
    { email: "user2@example.com", name: "User Dua" },
    { email: "user3@example.com", name: "User Tiga" },
  ];

  for (const u of users) {
    const user = await prisma.user.create({ data: u });
    console.log(`User created: ${user.id} - ${user.email}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
