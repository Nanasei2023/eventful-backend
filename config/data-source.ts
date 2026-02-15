import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Event } from "../entities/Event";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  synchronize: true,
  logging: false,
  entities: [User, Event],  // ✅ IMPORTANT
});
