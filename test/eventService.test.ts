import { calculatePopularity, Event } from "../src/api/v1/services/eventService";

describe("Event Service - calculatePopularity", () => {
  it("should calculate popularity correctly for normal registrations", () => {
    const event: Event = {
      id: 1,
      name: "Sample Event",
      date: "2025-01-01T00:00:00.000Z",
      capacity: 100,
      registrationCount: 50,
    };

    const result = calculatePopularity(event);

    expect(result.popularityScore).toBe(50); 
    expect(result.popularityTier).toBe("Moderate");
    expect(result.spotsRemaining).toBe(50);
  });

  it("should return 0 popularityScore if capacity is 0", () => {
    const event: Event = {
      id: 2,
      name: "No Capacity Event",
      date: "2025-01-01T00:00:00.000Z",
      capacity: 0,
      registrationCount: 0,
    };

    const result = calculatePopularity(event);

    expect(result.popularityScore).toBe(0);
    expect(result.popularityTier).toBe("New");
    expect(result.spotsRemaining).toBe(0);
  });

  it("should round popularityScore to 1 decimal place", () => {
    const event: Event = {
      id: 3,
      name: "Round Test",
      date: "2025-01-01T00:00:00.000Z",
      capacity: 3,
      registrationCount: 2,
    };

    const result = calculatePopularity(event);

    expect(result.popularityScore).toBe(66.7); 7
    expect(result.popularityTier).toBe("Moderate");
  });
});
