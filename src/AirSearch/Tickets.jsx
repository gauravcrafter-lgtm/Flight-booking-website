

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Tickets() {
  const location = useLocation();
  const navigate = useNavigate();

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const payload = location.state?.searchData;
    if (!payload) {
      navigate("/");
      return;
    }

    const fetchFlights = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://api.namantechnolab.com/api/Trip/AirGroupResults",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );
        const data = await response.json();
        
        if (Number(data?.Error?.ErrorCode) !== 0) {
          setError(data?.Error?.ErrorDesc || "API Error");
        } else {
          setFlights(data?.Contracts || []);
        }
      } catch (err) {
        setError("Server Error");
      } finally {
        setLoading(false);
      }
    };
    fetchFlights();
  }, [location.state, navigate]);

  // Time Formatter
  const formatTime = (iso) => (iso ? iso.split('T')[1] : "N/A");

  if (loading) return <div style={{ padding: "50px", textAlign: "center" }}><h2>🔍 Searching Flights...</h2></div>;
  if (error) return <div style={{ padding: "50px", color: "red", textAlign: "center" }}><h2>⚠️ {error}</h2></div>;

  return (
    <div style={{ padding: "20px", background: "#f5f5f5", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px" }}>Available Flights: {flights.length}</h2>

      {flights.map((flight, index) => {
        const segment = flight?.AirSegments?.[0]; // First Segment Data

        return (
          <div key={index} style={{ border: "1px solid #ddd", borderRadius: "12px", padding: "20px", marginBottom: "20px", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
            
            {/* Header: Airline & Segment Type */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
              <h3 style={{ margin: 0 }}>✈️ {segment?.AirlineName || "Airline"} ({segment?.AirlineCode}-{segment?.FlightNumber})</h3>
              <span style={{ fontSize: "0.8rem", background: "#e0e0e0", padding: "4px 10px", borderRadius: "15px" }}>{segment?.SegmentType}</span>
            </div>

            {/* Flight Body: Origin -> Destination */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{formatTime(segment?.DepartureDateTime)}</div>
                <div style={{ fontWeight: "bold" }}>{segment?.Origen}</div>
                <div style={{ fontSize: "0.85rem", color: "#666" }}>{segment?.SourceCity}</div>
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.9rem", color: "#888" }}>{segment?.Duration}</div>
                <div style={{ borderTop: "1px solid #ccc", width: "80px", margin: "5px auto" }} />
                <div style={{ color: "green", fontSize: "0.8rem" }}>{segment?.NumberofStops === 0 ? "Non-stop" : `${segment?.NumberofStops} Stop(s)`}</div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{formatTime(segment?.ArrivalDateTime)}</div>
                <div style={{ fontWeight: "bold" }}>{segment?.Destination}</div>
                <div style={{ fontSize: "0.85rem", color: "#666" }}>{segment?.DestinationCity}</div>
              </div>
            </div>

            {/* Footer: Baggage & Price */}
            <div style={{ marginTop: "20px", paddingTop: "15px", borderTop: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: "0.85rem", marginRight: "15px" }}>🧳 Check-in: <b>{segment?.BaggageAllowed?.CheckInBaggage}</b></span>
                <span style={{ fontSize: "0.85rem" }}>💼 Hand: <b>{segment?.BaggageAllowed?.HandBaggage}</b></span>
              </div>
              <div style={{ textAlign: "right" }}>
                <h2 style={{ color: "green", margin: 0 }}>₹ {flight?.GrossFare || "N/A"}</h2>
                <button style={{ marginTop: "10px", padding: "10px 25px", background: "#004a99", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Book Now</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Tickets;




