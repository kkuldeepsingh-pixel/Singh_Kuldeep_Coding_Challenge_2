export interface Event {
  id: number;
  name: string;
  date: string;
  capacity: number;
  registrationCount: number;
}

export interface Attendee {
  id: number;
  name: string;
  email: string;
}

// Hardcoded events
export const events: Event[] = [
  { id: 1, name: "Tech Conference 2025", date: "2025-03-15T09:00:00.000Z", capacity: 200, registrationCount: 185 },
  { id: 2, name: "Startup Pitch Night", date: "2025-02-20T18:00:00.000Z", capacity: 50, registrationCount: 12 },
  { id: 3, name: "Web Dev Workshop", date: "2025-02-10T10:00:00.000Z", capacity: 30, registrationCount: 30 },
];

// Hardcoded attendees
export const attendees: Attendee[] = [
  { id: 1, name: "Jordan Smith", email: "jordan.smith@email.com" },
  { id: 2, name: "Alex Chen", email: "alex.chen@email.com" },
];

// Service functions
export const getAllEvents = () => events;
export const getEventById = (id: number) => events.find(e => e.id === id);

export const calculatePopularity = (event: Event) => {
  const spotsRemaining = event.capacity - event.registrationCount;
  let popularityScore = 0;

  if (event.capacity > 0) {
    popularityScore = parseFloat(((event.registrationCount / event.capacity) * 100).toFixed(1));
  }

  let popularityTier = "New";

  if (popularityScore >= 90) popularityTier = "Hot";
  else if (popularityScore >= 70) popularityTier = "Popular";
  else if (popularityScore >= 50) popularityTier = "Moderate";
  else if (popularityScore >= 25) popularityTier = "Building";

  return {
    ...event,
    spotsRemaining,
    popularityScore,
    popularityTier,
  };
};
