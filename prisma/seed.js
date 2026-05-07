const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

async function main() {
  console.log("🌱 Seeding database...");

  const products = [
    {
      name: "Classic White T-Shirt",
      slug: slugify("Classic White T-Shirt"),
      price: 99,
      stock: 20,
      description: "Premium cotton essential tee",
      image: "https://picsum.photos/600/800?1",
    },
    {
      name: "Oversized Black Hoodie",
      slug: slugify("Oversized Black Hoodie"),
      price: 199,
      stock: 15,
      description: "Heavyweight streetwear hoodie",
      image: "https://picsum.photos/600/800?2",
    },
    {
      name: "Minimal Sneakers",
      slug: slugify("Minimal Sneakers"),
      price: 249,
      stock: 10,
      description: "Clean modern sneakers",
      image: "https://picsum.photos/600/800?3",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log("✅ Products seeded");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });