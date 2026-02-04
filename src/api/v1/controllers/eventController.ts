import { Request, Response } from "express";
import { getAllEvents, getEventById, calculatePopularity, Event } from "../services/eventService";
import { HTTP_STATUS } from "../../../Constants/httpConstants";

// GET all events
export const getEvents = (_req: Request, res: Response) => {
  const events = getAllEvents();
  res.status(HTTP_STATUS.OK).json({
    message: "Events retrieved",
    count: events.length,
    data: events,
  });
};

// GET single event by ID
export const getEvent = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const event = getEventById(id);

  if (!event) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });
  }

  res.status(HTTP_STATUS.OK).json({ message: "Event retrieved", data: event });
};

// GET event popularity
export const getPopularity = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const event = getEventById(id);

  if (!event) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });
  }

  const popularEvent = calculatePopularity(event);
  res.status(HTTP_STATUS.OK).json({ message: "Event popularity calculated", data: popularEvent });
};

// POST a new event
export const createEvent = (req: Request, res: Response) => {
  const { name, date, capacity } = req.body;
  if (!name || !date || capacity === undefined) {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({ message: "Missing required field" });
  }

  const newEvent: Event = {
    id: getAllEvents().length + 1, 
    name,
    date,
    capacity,
    registrationCount: 0,
  };

  getAllEvents().push(newEvent);
  res.status(HTTP_STATUS.CREATED).json({ message: "Event created", data: newEvent });
};

// PUT an event
export const updateEvent = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, date, capacity } = req.body;

  const event = getEventById(id);
  if (!event) return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });

  if (name) event.name = name;
  if (date) event.date = date;
  if (capacity !== undefined) event.capacity = capacity;

  res.status(HTTP_STATUS.OK).json({ message: "Event updated", data: event });
};

// DELETE an event
export const deleteEvent = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const events = getAllEvents();
  const index = events.findIndex((e) => e.id === id);

  if (index === -1) return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });

  const deleted = events.splice(index, 1);
  res.status(HTTP_STATUS.OK).json({ message: "Event deleted", data: deleted[0] });
};
