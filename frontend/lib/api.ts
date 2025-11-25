import {
  Building,
  ApartmentRequest,
  CommonRoomRequest,
  TemperatureRequest,
  UpdateRoomRequest,
  Room,
} from '@/types';

const API_BASE_URL = 'http://localhost:8080/api';

export const buildingApi = {
  getBuilding: async (): Promise<Building> => {
    const response = await fetch(`${API_BASE_URL}/building`);
    if (!response.ok) throw new Error('Failed to fetch building data');
    return response.json();
  },

  updateTemperature: async (temperature: number): Promise<Building> => {
    const response = await fetch(`${API_BASE_URL}/building/temperature`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ temperature } as TemperatureRequest),
    });
    if (!response.ok) throw new Error('Failed to update temperature');
    return response.json();
  },

  addApartment: async (data: ApartmentRequest): Promise<Room> => {
    const response = await fetch(`${API_BASE_URL}/rooms/apartment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to add apartment');
    return response.json();
  },

  addCommonRoom: async (data: CommonRoomRequest): Promise<Room> => {
    const response = await fetch(`${API_BASE_URL}/rooms/common`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to add common room');
    return response.json();
  },

  updateRoom: async (id: string, data: UpdateRoomRequest): Promise<Room> => {
    const response = await fetch(`${API_BASE_URL}/rooms/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update room');
    return response.json();
  },

  deleteRoom: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/rooms/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete room');
  },
};
