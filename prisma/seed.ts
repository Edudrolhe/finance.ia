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

  await prisma.transaction.createMany({
    data: [
      {
        name: "Supermercado Extra",
        amount: 250.5,
        type: "EXPENSE",
        category: "FOOD",
        paymentMethod: "CREDIT_CARD",
        date: new Date(),
        userId: USER_ID,
      },
      {
        name: "Desenvolvimento Web Freelance",
        amount: 3500.0,
        type: "DEPOSIT",
        category: "SALARY",
        paymentMethod: "PIX",
        date: new Date(),
        userId: USER_ID,
      },
      {
        name: "Fundo de Investimento",
        amount: 500.0,
        type: "INVESTMENT",
        category: "OTHER",
        paymentMethod: "BANK_TRANSFER",
        date: new Date(),
        userId: USER_ID,
      },
    ],
  });

  console.log("✅ Banco de dados preenchido automaticamente com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
