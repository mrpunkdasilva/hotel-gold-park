import { formatIsoToBrDate } from "../../../../shared/domain/date-utils";
import { ReservationResponseDto } from "../../domain/dto/reservations-response.dto";
import {
  HOTEL_WHATSAPP_NUMBER,
  ReservationEntity,
} from "../../domain/types/reservations.types";

const ROOM_CATEGORY_LABEL: Record<ReservationEntity["roomCategory"], string> = {
  DOUBLE: "Duplo",
  TRIPLE: "Triplo",
};

export function buildReservationWhatsAppMessage(
  entity: ReservationEntity,
): string {
  const nightsLabel = entity.nights === 1 ? "diária" : "diárias";
  const guestsLabel = entity.guestCount === 1 ? "hóspede" : "hóspedes";
  const lines = [
    "Olá, Hotel Gold Park! Gostaria de solicitar uma RESERVA DIRETA:",
    `- Check-in: ${formatIsoToBrDate(entity.checkIn)} | Check-out: ${formatIsoToBrDate(entity.checkOut)} (${entity.nights} ${nightsLabel})`,
    `- Quarto: ${ROOM_CATEGORY_LABEL[entity.roomCategory]} (${entity.guestCount} ${guestsLabel})`,
    `- Nome: ${entity.guestName}`,
    `- Telefone: ${entity.guestPhone}`,
  ];
  if (entity.notes) {
    lines.push(`- Observação: ${entity.notes}`);
  }
  return lines.join("\n");
}

export class ReservationMapper {
  static toResponseDto(entity: ReservationEntity): ReservationResponseDto {
    const whatsappMessage = buildReservationWhatsAppMessage(entity);
    const whatsappUrl = `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    return {
      id: entity.id,
      roomId: entity.roomId,
      roomCategory: entity.roomCategory,
      checkIn: entity.checkIn,
      checkOut: entity.checkOut,
      nights: entity.nights,
      guestCount: entity.guestCount,
      guestName: entity.guestName,
      guestPhone: entity.guestPhone,
      ...(entity.notes ? { notes: entity.notes } : {}),
      nightlyRateBrl: entity.nightlyRateBrl,
      estimatedTotalBrl: entity.estimatedTotalBrl,
      status: entity.status,
      whatsappMessage,
      whatsappUrl,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
