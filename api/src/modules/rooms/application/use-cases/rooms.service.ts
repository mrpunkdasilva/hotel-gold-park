import { ConflictError, NotFoundError } from "../../../../shared/domain/errors";
import {
  CreateRoomRequestDto,
  ListRoomsQueryDto,
  UpdateRoomRequestDto,
} from "../../domain/dto/rooms-request.dto";
import { RoomResponseDto } from "../../domain/dto/rooms-response.dto";
import { RoomMapper } from "../../infra/mappers/rooms.mapper";
import { RoomRepository } from "../../infra/repositories/rooms.repository";

const DEFAULT_AMENITIES = [
  "Air conditioning",
  "Flat-screen TV",
  "Private bathroom",
  "Free Wi-Fi",
  "Continental breakfast included",
];

export class RoomsService {
  constructor(private readonly roomRepository: RoomRepository) {}

  async listRooms(filters?: ListRoomsQueryDto): Promise<RoomResponseDto[]> {
    const rooms = await this.roomRepository.findAll(filters);
    return rooms.map(RoomMapper.toResponseDto);
  }

  async getRoomById(id: string): Promise<RoomResponseDto> {
    const room = await this.roomRepository.findById(id);
    if (!room) {
      throw new NotFoundError(`Room '${id}' was not found.`);
    }
    return RoomMapper.toResponseDto(room);
  }

  async createRoom(input: CreateRoomRequestDto): Promise<RoomResponseDto> {
    const existing = await this.roomRepository.findByCode(input.code);
    if (existing) {
      throw new ConflictError(`Room code '${input.code}' already exists.`);
    }

    const created = await this.roomRepository.create({
      code: input.code,
      name: input.name,
      category: input.category,
      baseRateBrl: input.baseRateBrl,
      status: input.status ?? "AVAILABLE",
      amenities: input.amenities ?? [...DEFAULT_AMENITIES],
      internalNotes: input.internalNotes,
    });

    return RoomMapper.toResponseDto(created);
  }

  async updateRoom(
    id: string,
    input: UpdateRoomRequestDto,
  ): Promise<RoomResponseDto> {
    const updated = await this.roomRepository.update(id, input);
    if (!updated) {
      throw new NotFoundError(`Room '${id}' was not found.`);
    }
    return RoomMapper.toResponseDto(updated);
  }
}
