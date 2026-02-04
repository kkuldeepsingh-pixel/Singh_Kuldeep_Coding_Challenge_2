import express from "express";
import {
  getEvents,
  getEvent,
  getPopularity,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController";

const router = express.Router();

router.get("/events", getEvents);
router.get("/events/:id", getEvent);
router.get("/events/:id/popularity", getPopularity);
router.post("/events", createEvent);
router.put("/events/:id", updateEvent);
router.delete("/events/:id", deleteEvent);

export default router;
