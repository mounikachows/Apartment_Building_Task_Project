'use client';

import { useState } from 'react';

type RoomType = 'apartment' | 'common';
type CommonRoomType = 'GYM' | 'LIBRARY' | 'LAUNDRY';

interface AddRoomFormProps {
  onAddRoom: (type: RoomType, data: any) => void;
}

export default function AddRoomForm({ onAddRoom }: AddRoomFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [roomType, setRoomType] = useState<RoomType>('apartment');
  const [formData, setFormData] = useState({
    id: '',
    ownerName: '',
    commonRoomType: 'GYM' as CommonRoomType,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.id.trim()) {
      alert('Please enter a room ID');
      return;
    }

    if (roomType === 'apartment') {
      if (!formData.ownerName.trim()) {
        alert('Please enter an owner name');
        return;
      }
      onAddRoom('apartment', {
        id: formData.id,
        ownerName: formData.ownerName,
      });
    } else {
      onAddRoom('common', {
        id: formData.id,
        type: formData.commonRoomType,
      });
    }

    setFormData({ id: '', ownerName: '', commonRoomType: 'GYM' });
    setIsOpen(false);
  };

  return (
    <div className="mb-6">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full py-3 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold shadow-md"
        >
          ➕ Add New Room
        </button>
      ) : (
        <div className="bg-white border-2 border-gray-300 rounded-lg p-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Add New Room</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Type
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="apartment"
                    checked={roomType === 'apartment'}
                    onChange={(e) => setRoomType(e.target.value as RoomType)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">🏠 Apartment</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="common"
                    checked={roomType === 'common'}
                    onChange={(e) => setRoomType(e.target.value as RoomType)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">🏢 Common Room</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Room ID *
              </label>
              <input
                type="text"
                value={formData.id}
                onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                placeholder="e.g., 103, GymRoom2"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            {roomType === 'apartment' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Owner Name *
                </label>
                <input
                  type="text"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  placeholder="e.g., John Doe"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
            )}

            {roomType === 'common' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Common Room Type *
                </label>
                <select
                  value={formData.commonRoomType}
                  onChange={(e) => setFormData({ ...formData, commonRoomType: e.target.value as CommonRoomType })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="GYM">💪 Gym</option>
                  <option value="LIBRARY">📚 Library</option>
                  <option value="LAUNDRY">🧺 Laundry</option>
                </select>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold"
              >
                Add Room
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 py-2 px-4 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
