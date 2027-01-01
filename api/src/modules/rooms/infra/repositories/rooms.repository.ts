import { randomUUID } from "node:crypto";
import { ListRoomsQueryDto } from "../../domain/dto/rooms-request.dto";
import {
  ROOM_CAPACITY,
  RoomCategory,
  RoomEntity,
  RoomStatus,
} from "../../domain/types/rooms.types";

export interface CreateRoomRecord {
  code: string;
  name: string;
  category: RoomCategory;
  baseRateBrl: number;
  status: RoomStatus;
  amenities: string[];
  internalNotes?: string;
}

export interface UpdateRoomRecord {
  name?: string;
  baseRateBrl?: number;
  status?: RoomStatus;
  amenities?: string[];
  internalNotes?: string;
}

export interface RoomRepository {
  findAll(filters?: ListRoomsQueryDto): Promise<RoomEntity[]>;
  findById(id: string): Promise<RoomEntity | null>;
  findByCode(code: string): Promise<RoomEntity | null>;
  findAvailableByCategory(category: RoomCategory): Promise<RoomEntity[]>;
  create(input: CreateRoomRecord): Promise<RoomEntity>;
  update(id: string, input: UpdateRoomRecord): Promise<RoomEntity | null>;
}

const DEFAULT_AMENITIES = [
  "Air conditioning",
  "Flat-screen TV",
  "Private bathroom",
  "Free Wi-Fi",
  "Continental breakfast included",
];

export class InMemoryRoomRepository implements RoomRepository {
  private readonly items = new Map<string, RoomEntity>();

  constructor(seedDefaultRooms = true) {
    if (seedDefaultRooms) {
      const now = new Date().toISOString();
      const seeds: RoomEntity[] = [
        {
          id: "room-double-101",
          code: "101",
          name: "Quarto Duplo Standard",
          category: "DOUBLE",
          maxGuests: ROOM_CAPACITY.DOUBLE,
          baseRateBrl: 220,
          status: "AVAILABLE",
          amenities: [...DEFAULT_AMENITIES],
          createdAt: now,
          updatedAt: now,
        },
        {
          id: "room-triple-201",
          code: "201",
          name: "Quarto Triplo Conforto",
          category: "TRIPLE",
          maxGuests: ROOM_CAPACITY.TRIPLE,
          baseRateBrl: 290,
          status: "AVAILABLE",
          amenities: [...DEFAULT_AMENITIES],
          createdAt: now,
          updatedAt: now,
        },
      ];
      for (const room of seeds) {
        this.items.set(room.id, room);
      }
    }
  }

  async findAll(filters?: ListRoomsQueryDto): Promise<RoomEntity[]> {
    const all = Array.from(this.items.values());
    return all.filter((room) => {
      if (filters?.category && room.category !== filters.category) return false;
      if (filters?.status && room.status !== filters.status) return false;
      return true;
    });
  }

  async findById(id: string): Promise<RoomEntity | null> {
    return this.items.get(id) ?? null;
  }

  async findByCode(code: string): Promise<RoomEntity | null> {
    for (const room of this.items.values()) {
      if (room.code.toLowerCase() === code.toLowerCase()) {
        return room;
      }
    }
    return null;
  }

  async findAvailableByCategory(category: RoomCategory): Promise<RoomEntity[]> {
    return this.findAll({ category, status: "AVAILABLE" });
  }

  async create(input: CreateRoomRecord): Promise<RoomEntity> {
    const now = new Date().toISOString();
    const entity: RoomEntity = {
      id: randomUUID(),
      code: input.code,
      name: input.name,
      category: input.category,
      maxGuests: ROOM_CAPACITY[input.category],
      baseRateBrl: input.baseRateBrl,
      status: input.status,
      amenities: input.amenities,
      internalNotes: input.internalNotes,
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(entity.id, entity);
    return entity;
  }

  async update(id: string, input: UpdateRoomRecord): Promise<RoomEntity | null> {
    const existing = this.items.get(id);
    if (!existing) return null;

    const updated: RoomEntity = {
      ...existing,
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.baseRateBrl !== undefined ? { baseRateBrl: input.baseRateBrl } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.amenities !== undefined ? { amenities: [...input.amenities] } : {}),
      ...(input.internalNotes !== undefined
        ? { internalNotes: input.internalNotes }
        : {}),
      updatedAt: new Date().toISOString(),
    };
    this.items.set(id, updated);
    return updated;
  }
}
