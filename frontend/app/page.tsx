'use client';

import { useEffect, useState } from 'react';
import BuildingHeader from '@/components/BuildingHeader';
import RoomCard from '@/components/RoomCard';
import AddRoomForm from '@/components/AddRoomForm';
import { Building } from '@/types';
import { buildingApi } from '@/lib/api';

export default function Home() {
  const [building, setBuilding] = useState<Building | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBuilding = async () => {
    try {
      setLoading(true);
      const data = await buildingApi.getBuilding();
      setBuilding(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch building data. Make sure the backend is running on http://localhost:8080');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuilding();
  }, []);

  const handleTemperatureChange = async (temperature: number) => {
    try {
      const updated = await buildingApi.updateTemperature(temperature);
      setBuilding(updated);
    } catch (err) {
      alert('Failed to update temperature');
      console.error(err);
    }
  };

  const handleAddRoom = async (type: 'apartment' | 'common', data: any) => {
    try {
      if (type === 'apartment') {
        await buildingApi.addApartment(data);
      } else {
        await buildingApi.addCommonRoom(data);
      }
      await fetchBuilding();
    } catch (err) {
      alert('Failed to add room');
      console.error(err);
    }
  };

  const handleUpdateRoom = async (id: string, data: any) => {
    try {
      await buildingApi.updateRoom(id, data);
      await fetchBuilding();
    } catch (err) {
      alert('Failed to update room');
      console.error(err);
    }
  };

  const handleDeleteRoom = async (id: string) => {
    try {
      await buildingApi.deleteRoom(id);
      await fetchBuilding();
    } catch (err) {
      alert('Failed to delete room');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700">Loading building data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-8 max-w-lg">
          <h2 className="text-2xl font-bold text-red-800 mb-4">⚠️ Connection Error</h2>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={fetchBuilding}
            className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition font-semibold"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!building) return null;

  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <BuildingHeader
          currentTemperature={building.requestedTemperature}
          onTemperatureChange={handleTemperatureChange}
        />

        <AddRoomForm onAddRoom={handleAddRoom} />

        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Rooms ({building.rooms.length})
          </h2>
        </div>

        {building.rooms.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-500 text-lg">No rooms available. Add a room to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {building.rooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onUpdate={handleUpdateRoom}
                onDelete={handleDeleteRoom}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
