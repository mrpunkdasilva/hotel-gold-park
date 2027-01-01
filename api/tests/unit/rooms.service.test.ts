import { describe, expect, it } from "vitest";
import { RoomsService } from "../../src/modules/rooms/application/use-cases/rooms.service";
import { InMemoryRoomRepository } from "../../src/modules/rooms/infra/repositories/rooms.repository";
import { ConflictError, NotFoundError } from "../../src/shared/domain/errors";

describe("RoomsService", () => {
  it("lists seeded Double and Triple rooms with 10% direct booking discount", async () => {
    const service = new RoomsService(new InMemoryRoomRepository());
    const rooms = await service.listRooms();

    expect(rooms).toHaveLength(2);
    const doubleRoom = rooms.find((r) => r.category === "DOUBLE");
    const tripleRoom = rooms.find((r) => r.category === "TRIPLE");

    expect(doubleRoom?.maxGuests).toBe(2);
    expect(doubleRoom?.baseRateBrl).toBe(220);
    expect(doubleRoom?.directRateBrl).toBe(198);

    expect(tripleRoom?.maxGuests).toBe(3);
    expect(tripleRoom?.baseRateBrl).toBe(290);
    expect(tripleRoom?.directRateBrl).toBe(261);
  });

  it("creates a room and prevents duplicate room codes", async () => {
    const service = new RoomsService(new InMemoryRoomRepository(false));
    const created = await service.createRoom({
      code: "102",
      name: "Quarto Duplo Executivo",
      category: "DOUBLE",
      baseRateBrl: 250,
      internalNotes: "Replace AC filter next month",
    });

    expect(created.code).toBe("102");
    expect(created.directRateBrl).toBe(225);
    expect(created.status).toBe("AVAILABLE");
    expect("internalNotes" in created).toBe(false);

    await expect(
      service.createRoom({
        code: "102",
        name: "Duplicate",
        category: "DOUBLE",
        baseRateBrl: 250,
      }),
    ).rejects.toThrow(ConflictError);
  });

  it("updates room status to MAINTENANCE and throws NotFoundError for unknown id", async () => {
    const service = new RoomsService(new InMemoryRoomRepository());
    const updated = await service.updateRoom("room-double-101", {
      status: "MAINTENANCE",
    });
    expect(updated.status).toBe("MAINTENANCE");

    await expect(
      service.updateRoom("non-existent", { status: "AVAILABLE" }),
    ).rejects.toThrow(NotFoundError);
  });
});
