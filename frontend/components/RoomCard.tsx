'use client';

import { Room, isApartment, isCommonRoom } from '@/types';
import { useState } from 'react';

interface RoomCardProps {
  room: Room;
  onUpdate: (id: string, data: any) => void;
  onDelete: (id: string) => void;
}

export default function RoomCard({ room, onUpdate, onDelete }: RoomCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    temperature: room.temperature.toString(),
    ownerName: isApartment(room) ? room.ownerName : '',
  });

  const handleUpdate = () => {
    const updatePayload: any = {
      temperature: parseFloat(editData.temperature),
    };

    if (isApartment(room)) {
      updatePayload.ownerName = editData.ownerName;
    }

    onUpdate(room.id, updatePayload);
    setIsEditing(false);
  };

  const getRoomType = () => {
    if (isApartment(room)) return '🏠 Apartment';
    if (isCommonRoom(room)) {
      switch (room.type) {
        case 'GYM': return '💪 Gym';
        case 'LIBRARY': return '📚 Library';
        case 'LAUNDRY': return '🧺 Laundry';
      }
    }
    return '📦 Room';
  };

  const getStatusColor = () => {
    if (room.heatingEnabled) return 'bg-red-100 border-red-300';
    if (room.coolingEnabled) return 'bg-blue-100 border-blue-300';
    return 'bg-green-100 border-green-300';
  };

  const getStatusIcon = () => {
    if (room.heatingEnabled) return '🔥';
    if (room.coolingEnabled) return '❄️';
    return '✅';
  };

  const getStatusText = () => {
    if (room.heatingEnabled) return 'Heating';
    if (room.coolingEnabled) return 'Cooling';
    return 'Optimal';
  };

  return (
    <div className={`border-2 rounded-lg p-4 shadow-md transition-all hover:shadow-lg ${getStatusColor()}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{getRoomType()}</h3>
          <p className="text-sm text-gray-600">ID: {room.id}</p>
        </div>
        <span className="text-2xl">{getStatusIcon()}</span>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Temperature (°C)
            </label>
            <input
              type="number"
              step="0.1"
              value={editData.temperature}
              onChange={(e) => setEditData({ ...editData, temperature: e.target.value })}
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {isApartment(room) && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Owner Name
              </label>
              <input
                type="text"
                value={editData.ownerName}
                onChange={(e) => setEditData({ ...editData, ownerName: e.target.value })}
                className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="flex-1 px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Temperature:</span>
              <span className="text-2xl font-bold text-gray-900">
                {room.temperature.toFixed(1)}°C
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <span className="font-semibold text-gray-900">{getStatusText()}</span>
            </div>

            {isApartment(room) && (
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Owner:</span>
                <span className="font-medium text-gray-900">{room.ownerName}</span>
              </div>
            )}

            {isCommonRoom(room) && (
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Type:</span>
                <span className="font-medium text-gray-900">{room.type}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm font-medium"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => {
                if (confirm(`Are you sure you want to delete ${room.id}?`)) {
                  onDelete(room.id);
                }
              }}
              className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm font-medium"
            >
              🗑️ Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
