export interface Room {
  id: string;
  temperature: number;
  heatingEnabled: boolean;
  coolingEnabled: boolean;
}

export interface Apartment extends Room {
  ownerName: string;
}

export interface CommonRoom extends Room {
  type: 'GYM' | 'LIBRARY' | 'LAUNDRY';
}

export interface Building {
  requestedTemperature: number;
  rooms: Room[];
}
export interface TemperatureRequest {
  temperature: number;
}

export interface ApartmentRequest {
  id: string;
  ownerName: string;
}

export interface CommonRoomRequest {
  id: string;
  type: 'GYM' | 'LIBRARY' | 'LAUNDRY';
}

export interface UpdateRoomRequest {
  temperature?: number;
  heatingEnabled?: boolean;
  coolingEnabled?: boolean;
  ownerName?: string;
  type?: string;
}

export function isApartment(room: Room): room is Apartment {
  return 'ownerName' in room;
}

export function isCommonRoom(room: Room): room is CommonRoom {
  return 'type' in room;
}
