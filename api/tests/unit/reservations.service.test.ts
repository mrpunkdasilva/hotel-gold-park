import { describe, expect, it } from "vitest";
import { ReservationsService } from "../../src/modules/reservations/application/use-cases/reservations.service";
import { InMemoryReservationRepository } from "../../src/modules/reservations/infra/repositories/reservations.repository";
import { InMemoryRoomRepository } from "../../src/modules/rooms/infra/repositories/rooms.repository";
import {
  ConflictError,
  UnprocessableEntityError,
} from "../../src/shared/domain/errors";

const FIXED_NOW = () => new Date("2027-05-01T12:00:00.000Z");

describe("ReservationsService", () => {
  it("creates a direct pre-reservation, calculates nights/total, and formats WhatsApp summary", async () => {
    const service = new ReservationsService(
      new InMemoryReservationRepository(),
      new InMemoryRoomRepository(),
      FIXED_NOW,
    );

    const created = await service.createPreReservation({
      roomCategory: "DOUBLE",
      checkIn: "2027-05-15",
      checkOut: "2027-05-17",
      guestCount: 2,
      guestName: "Carlos Silva",
      guestPhone: "(11) 99999-0000",
      notes: "Chegada após 20h",
    });

    expect(created.nights).toBe(2);
    expect(created.nightlyRateBrl).toBe(198);
    expect(created.estimatedTotalBrl).toBe(396);
    expect(created.status).toBe("PENDING");
    expect(created.whatsappMessage).toContain("RESERVA DIRETA");
    expect(created.whatsappMessage).toContain("15/05/2027");
    expect(created.whatsappMessage).toContain("17/05/2027 (2 diárias)");
    expect(created.whatsappMessage).toContain("Quarto: Duplo (2 hóspedes)");
    expect(created.whatsappUrl).toContain("https://wa.me/5511981473600?text=");
  });

  it("rejects check-in dates in the past", async () => {
    const service = new ReservationsService(
      new InMemoryReservationRepository(),
      new InMemoryRoomRepository(),
      FIXED_NOW,
    );

    await expect(
      service.createPreReservation({
        roomCategory: "DOUBLE",
        checkIn: "2027-04-30",
        checkOut: "2027-05-02",
        guestCount: 2,
        guestName: "Carlos Silva",
        guestPhone: "(11) 99999-0000",
      }),
    ).rejects.toThrow(UnprocessableEntityError);
  });

  it("rejects guestCount exceeding room category capacity", async () => {
    const service = new ReservationsService(
      new InMemoryReservationRepository(),
      new InMemoryRoomRepository(),
      FIXED_NOW,
    );

    await expect(
      service.createPreReservation({
        roomCategory: "DOUBLE",
        checkIn: "2027-05-15",
        checkOut: "2027-05-17",
        guestCount: 3,
        guestName: "Carlos Silva",
        guestPhone: "(11) 99999-0000",
      }),
    ).rejects.toThrow(UnprocessableEntityError);
  });

  it("rejects pre-reservation when no rooms are available in category", async () => {
    const roomRepo = new InMemoryRoomRepository();
    await roomRepo.update("room-double-101", { status: "MAINTENANCE" });

    const service = new ReservationsService(
      new InMemoryReservationRepository(),
      roomRepo,
      FIXED_NOW,
    );

    await expect(
      service.createPreReservation({
        roomCategory: "DOUBLE",
        checkIn: "2027-05-15",
        checkOut: "2027-05-17",
        guestCount: 2,
        guestName: "Carlos Silva",
        guestPhone: "(11) 99999-0000",
      }),
    ).rejects.toThrow(ConflictError);
  });

  it("enforces valid reservation status transitions", async () => {
    const service = new ReservationsService(
      new InMemoryReservationRepository(),
      new InMemoryRoomRepository(),
      FIXED_NOW,
    );

    const created = await service.createPreReservation({
      roomCategory: "TRIPLE",
      checkIn: "2027-05-15",
      checkOut: "2027-05-16",
      guestCount: 3,
      guestName: "Ana Souza",
      guestPhone: "(11) 98888-1111",
    });

    const confirmed = await service.updateReservationStatus(
      created.id,
      "CONFIRMED",
    );
    expect(confirmed.status).toBe("CONFIRMED");

    const checkedIn = await service.updateReservationStatus(
      created.id,
      "CHECKED_IN",
    );
    expect(checkedIn.status).toBe("CHECKED_IN");

    // Cannot cancel after check-in
    await expect(
      service.updateReservationStatus(created.id, "CANCELLED"),
    ).rejects.toThrow(ConflictError);

    const checkedOut = await service.updateReservationStatus(
      created.id,
      "CHECKED_OUT",
    );
    expect(checkedOut.status).toBe("CHECKED_OUT");
  });
});
