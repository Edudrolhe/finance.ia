import "dotenv/config";
import { PrismaClient } from "../src/generated/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const USER_ID = "user_teste_clerk";

async function main() {
  await prisma.transaction.deleteMany();

  await prisma.transaction.create({
    data: {
      name: "011",
      amount: 100,
      type: "EXPENSE",
      category: "OTHER",
      paymentMethod: "CASH",
      date: new Date(),
      userId: "user_teste_clerk",
    },
  });

  console.log("✅ Banco limpo. Transação 011 criada para teste.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
