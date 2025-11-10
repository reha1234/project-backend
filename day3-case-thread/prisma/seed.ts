import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // 1. user
  const user1 = await prisma.user.create({
    data: {
      name: "Mahmuda Areha",
      email: "mahmuda@example.com",
    },
  });

  // 2. category
  const cat1 = await prisma.category.create({
    data: { name: "Technology" },
  });
  const cat2 = await prisma.category.create({
    data: { name: "Lifestyle" },
  });

  // 3. post
  const post1 = await prisma.post.create({
    data: {
      title: "Belajar Prisma dengan Express",
      content: "Panduan singkat menggunakan Prisma ORM.",
      categoryId: cat1.id,
      userId: user1.id,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Cara Tidur Lebih Baik",
      content: "Kiat menjaga pola tidur untuk produktivitas.",
      categoryId: cat2.id,
      userId: user1.id,
    },
  });

  // 4. komentar
  await prisma.comment.createMany({
    data: [
      {
        content: "Keren banget tulisannya!",
        postId: post1.id,
        userId: user1.id,
      },
      { content: "Aku coba dan berhasil!", postId: post1.id, userId: user1.id },
      {
        content: "Terima kasih informasinya.",
        postId: post2.id,
        userId: user1.id,
      },
    ],
  });

  console.log("Data dummy berhasil ditambahkan!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
