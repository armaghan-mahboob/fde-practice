import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();

  const project = await prisma.project.create({
    data: {
      name: "Inventory portal",
      description: "Track stock",
      status: "active",
      tasks: {
        create: [
          { title: "Create product table" },
          { title: "Build stock endpoint" },
        ],
      },
    },
    include: { tasks: true },
  });

  console.log(
    JSON.stringify(
      {
        project: project.name,
        tasks: project.tasks.map((t) => t.title),
      },
      null,
      2,
    ),
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
