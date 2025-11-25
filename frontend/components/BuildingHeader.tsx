'use client';

import { useState } from 'react';

interface BuildingHeaderProps {
  currentTemperature: number;
  onTemperatureChange: (temperature: number) => void;
}

export default function BuildingHeader({
  currentTemperature,
  onTemperatureChange,
}: BuildingHeaderProps) {
  const [tempInput, setTempInput] = useState(currentTemperature.toString());
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTemp = parseFloat(tempInput);
    if (!isNaN(newTemp) && newTemp >= 10 && newTemp <= 40) {
      onTemperatureChange(newTemp);
      setIsEditing(false);
    } else {
      alert('Please enter a valid temperature between 10 and 40 degrees');
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-lg mb-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">🏢 Building Control System</h1>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Building Requested Temperature</p>
              {isEditing ? (
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    value={tempInput}
                    onChange={(e) => setTempInput(e.target.value)}
                    className="px-3 py-2 rounded bg-white text-gray-900 font-bold text-2xl w-32"
                    autoFocus
                  />
                  <span className="text-3xl font-bold">°C</span>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded font-semibold transition"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setTempInput(currentTemperature.toString());
                    }}
                    className="px-4 py-2 bg-gray-500 hover:bg-gray-600 rounded font-semibold transition"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-3">
                  <p className="text-4xl font-bold">{currentTemperature.toFixed(1)}°C</p>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded font-semibold transition"
                  >
                    ✏️ Change
                  </button>
                </div>
              )}
            </div>
            
            <div className="text-right">
              <p className="text-sm opacity-90 mb-1">Status</p>
              <p className="text-lg font-semibold">🟢 Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
