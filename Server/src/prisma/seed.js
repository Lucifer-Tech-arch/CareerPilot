import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import prisma from "../config/db.js";

dotenv.config();

const DEFAULT_PASSWORD = "Password123!";

async function main() {
  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 12);

  const users = [
    {
      fullName: "Krishna Goswami",
      email: "krishna.goswami@email.com",
      role: "JOB_SEEKER",
      isVerified: true,
    },
    {
      fullName: "Career Pilot Admin",
      email: "admin@careerpilot.com",
      role: "ADMIN",
      isVerified: true,
    },
    {
      fullName: "TechNova HR",
      email: "hr@technova.com",
      role: "EMPLOYER",
      isVerified: true,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        fullName: user.fullName,
        role: user.role,
        isVerified: user.isVerified,
      },
      create: {
        ...user,
        password: hashedPassword,
      },
    });
  }

  console.log("Seed completed.");
  console.log(`Default password for seeded users: ${DEFAULT_PASSWORD}`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
