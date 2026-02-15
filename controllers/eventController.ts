import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Event } from "../entities/Event";
import { User } from "../entities/User";

const eventRepo = AppDataSource.getRepository(Event);
const userRepo = AppDataSource.getRepository(User);

export const createEvent = async (
  req: Request & { user?: any },
  res: Response
) => {
  const { title, description, date, location } = req.body;

  const creator = await userRepo.findOneBy({ id: req.user.id });
  if (!creator) return res.status(404).json({ message: "User not found" });

  const event = eventRepo.create({
    title,
    description,
    date,
    location,
    creator,
  });

  await eventRepo.save(event);

  res.status(201).json({ message: "Event created", event });
};

export const getAllEvents = async (req: Request, res: Response) => {
  const events = await eventRepo.find({
    relations: ["creator"],
  });

  res.json(events);
};
