"use client";
import React, { useState } from "react";

const Page: React.FC = () => {
  const [lightOn, setLightOn] = useState(true);
  const [fanOn, setFanOn] = useState(false);
  const [temperature, setTemperature] = useState(24);

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="bg-white w-full max-w-3xl p-6 rounded-2xl shadow-md">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-6">
          🏠 Smart Home Dashboard
        </h1>

        {/* Grid of Devices */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Light Card */}
          <div className="p-4 rounded-xl shadow bg-gray-50 flex flex-col items-center">
            <span className="text-5xl mb-2">{lightOn ? "💡" : "🔌"}</span>
            <h2 className="font-semibold mb-2">Living Room Light</h2>
            <button
              onClick={() => setLightOn(!lightOn)}
              className={`px-4 py-2 rounded-lg text-white ${
                lightOn ? "bg-yellow-500" : "bg-gray-500"
              }`}
            >
              {lightOn ? "Turn Off" : "Turn On"}
            </button>
          </div>

          {/* Fan Card */}
          <div className="p-4 rounded-xl shadow bg-gray-50 flex flex-col items-center">
            <span className="text-5xl mb-2">{fanOn ? "🌀" : "❌"}</span>
            <h2 className="font-semibold mb-2">Bedroom Fan</h2>
            <button
              onClick={() => setFanOn(!fanOn)}
              className={`px-4 py-2 rounded-lg text-white ${
                fanOn ? "bg-green-600" : "bg-gray-500"
              }`}
            >
              {fanOn ? "Turn Off" : "Turn On"}
            </button>
          </div>

          {/* AC Card */}
          <div className="p-4 rounded-xl shadow bg-gray-50 flex flex-col items-center">
            <span className="text-5xl mb-2">❄️</span>
            <h2 className="font-semibold mb-2">Air Conditioner</h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTemperature((t) => t - 1)}
                className="px-3 py-1 bg-gray-300 rounded-lg"
              >
                -
              </button>
              <span className="text-lg font-bold">{temperature}°C</span>
              <button
                onClick={() => setTemperature((t) => t + 1)}
                className="px-3 py-1 bg-gray-300 rounded-lg"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
