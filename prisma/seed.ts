import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create categories
  await prisma.category.upsert({
    where: { slug: "engineering" },
    update: {},
    create: { name: "Engineering", slug: "engineering", description: "Technical articles" },
  });

  await prisma.category.upsert({
    where: { slug: "product" },
    update: {},
    create: { name: "Product", slug: "product", description: "Product updates" },
  });

  await prisma.category.upsert({
    where: { slug: "company" },
    update: {},
    create: { name: "Company", slug: "company", description: "Company news" },
  });

  // Create tags
  await prisma.tag.upsert({ where: { slug: "nextjs" }, update: {}, create: { name: "Next.js", slug: "nextjs" } });
  await prisma.tag.upsert({ where: { slug: "react" }, update: {}, create: { name: "React", slug: "react" } });
  await prisma.tag.upsert({ where: { slug: "typescript" }, update: {}, create: { name: "TypeScript", slug: "typescript" } });

  // Create site settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      siteName: "TechStartup",
      tagline: "Building the future",
      description: "A tech startup focused on innovation.",
    },
  });

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
