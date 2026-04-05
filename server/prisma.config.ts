import { config as loadEnv } from "dotenv";
import { defineConfig } from "@prisma/config";

loadEnv();

const databaseUrl =
  process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/rider_app";

export default defineConfig({
  schema: "./prisma/schema.prisma",
  datasource: {
    provider: "mongodb",
    url: databaseUrl,
  },
});

