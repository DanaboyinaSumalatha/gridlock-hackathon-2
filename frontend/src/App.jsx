import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const trafficData = [
  { time: "2 PM", traffic: 30 },
  { time: "3 PM", traffic: 45 },
  { time: "4 PM", traffic: 60 },
  { time: "5 PM", traffic: 85 },
  { time: "6 PM", traffic: 95 },
];

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>🚦 Gridlock AI</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          <p>Dashboard</p>
          <p>Traffic</p>
          <p>Routes</p>
          <p>Predictions</p>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ padding: "30px" }}>
        <h1>Smart Traffic Management System</h1>

        <p>
          AI-powered urban mobility and congestion prediction platform.
        </p>

        {/* Cards Section */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          {/* Traffic Status Card */}
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "250px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>🚗 Traffic Status</h2>
            <p>Moderate Traffic in Bengaluru</p>
          </div>

          {/* Route Card */}
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "250px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>🛣 Best Route</h2>
            <p>Fastest route available</p>
          </div>

          {/* AI Prediction Card */}
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              width: "250px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>🤖 AI Prediction</h2>
            <p>Heavy congestion expected at 6 PM</p>
          </div>
        </div>

        {/* Live Traffic Section */}
        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>📍 Live Traffic Updates</h2>

          <ul>
            <li>MG Road - Heavy Traffic 🔴</li>
            <li>Silk Board - Moderate Traffic 🟠</li>
            <li>Electronic City - Smooth Traffic 🟢</li>
          </ul>
        </div>

        {/* Route Finder Section */}
        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>🗺 Route Finder</h2>

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "20px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Enter Source"
              style={{
                padding: "10px",
                width: "200px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <input
              type="text"
              placeholder="Enter Destination"
              style={{
                padding: "10px",
                width: "200px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <button
              style={{
                padding: "10px 20px",
                backgroundColor: "#111827",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Find Route
            </button>
          </div>

          <p style={{ marginTop: "20px" }}>
            Suggested Route: MG Road → Silk Board → Electronic City
          </p>
        </div>

        {/* AI Assistant Section */}
        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>🤖 AI Traffic Assistant</h2>

          <p>
            AI Suggestion: Avoid Silk Board Junction between 5 PM - 7 PM
            due to expected heavy congestion.
          </p>

          <button
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Get AI Recommendation
          </button>
        </div>

        {/* Traffic Analytics Chart */}
        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>📊 Traffic Analytics</h2>

          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="traffic"
                  stroke="#2563eb"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Map Section */}
        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>🌍 Live Traffic Map</h2>

          <div style={{ height: "400px", marginTop: "20px" }}>
            <MapContainer
              center={[12.9716, 77.5946]}
              zoom={11}
              style={{
                height: "100%",
                width: "100%",
                borderRadius: "12px",
              }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={[12.9716, 77.5946]}>
                <Popup>Bengaluru Traffic Center 🚦</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;