import { formatIsoToBrDate } from "../../../../shared/domain/date-utils";
import { HOTEL_WHATSAPP_NUMBER } from "../../../reservations/domain/types/reservations.types";
import { CorporateQuoteResponseDto } from "../../domain/dto/corporate-quotes-response.dto";
import { CorporateQuoteEntity } from "../../domain/types/corporate-quotes.types";

const CATEGORY_LABEL: Record<CorporateQuoteEntity["roomCategory"], string> = {
  DOUBLE: "Duplo",
  TRIPLE: "Triplo",
  MIXED: "Misto (Duplo + Triplo)",
};

export function buildCorporateQuoteWhatsAppMessage(
  entity: CorporateQuoteEntity,
): string {
  const nightsLabel = entity.nights === 1 ? "diária" : "diárias";
  const vanText = entity.needsVanParking
    ? `Sim (${entity.vanCount} ${entity.vanCount === 1 ? "vaga" : "vagas"})`
    : "Não";

  const lines = [
    "Olá, Hotel Gold Park! Gostaria de solicitar uma COTAÇÃO CORPORATIVA:",
    `- Empresa: ${entity.companyName}`,
    `- Responsável: ${entity.contactName} | Telefone: ${entity.contactPhone}`,
    `- Período: ${formatIsoToBrDate(entity.checkIn)} a ${formatIsoToBrDate(entity.checkOut)} (${entity.nights} ${nightsLabel})`,
    `- Quartos: ${entity.roomCount}x (${CATEGORY_LABEL[entity.roomCategory]})`,
    `- Estacionamento para van/veículo leve: ${vanText}`,
    `- Faturamento com NF-e: ${entity.needsNfe ? "Sim" : "Não"}`,
  ];

  if (entity.notes) {
    lines.push(`- Observação: ${entity.notes}`);
  }
  return lines.join("\n");
}

export class CorporateQuoteMapper {
  static toResponseDto(entity: CorporateQuoteEntity): CorporateQuoteResponseDto {
    const whatsappMessage = buildCorporateQuoteWhatsAppMessage(entity);
    const whatsappUrl = `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    return {
      id: entity.id,
      companyName: entity.companyName,
      contactName: entity.contactName,
      contactPhone: entity.contactPhone,
      ...(entity.contactEmail ? { contactEmail: entity.contactEmail } : {}),
      roomCount: entity.roomCount,
      roomCategory: entity.roomCategory,
      checkIn: entity.checkIn,
      checkOut: entity.checkOut,
      nights: entity.nights,
      needsVanParking: entity.needsVanParking,
      vanCount: entity.vanCount,
      needsNfe: entity.needsNfe,
      ...(entity.notes ? { notes: entity.notes } : {}),
      estimatedBaseTotalBrl: entity.estimatedBaseTotalBrl,
      ...(entity.quotedTotalBrl !== undefined
        ? { quotedTotalBrl: entity.quotedTotalBrl }
        : {}),
      status: entity.status,
      whatsappMessage,
      whatsappUrl,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
