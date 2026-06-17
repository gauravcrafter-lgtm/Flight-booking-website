import React, { useState, useEffect, useRef } from "react";
import "../Hotel/CSS/Hotel.css";
import "../App.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function Index() {
  const [city, setCity] = useState("PUNE");
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(
    new Date(new Date().setDate(new Date().getDate() + 1))
  );
  const [checkInData, setCheckInData] = useState({});
  const [checkOutData, setCheckOutData] = useState({});
   const [rooms, setRooms] = useState([{ adults: 1, children: 0, childAges: [] }]);
  const [adults, setAdults] = useState(1);
  const checkInRef = useRef(null);
  const checkOutRef = useRef(null);
 const [showGuestPanel, setShowGuestPanel] = useState(false);
  const updateDate = (date, setter) => {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    setter({
      day: date.getDate(),
      month: months[date.getMonth()],
      year: date.getFullYear(),
      dayName: days[date.getDay()]
    });
  };

  const handleCheckIn = (e) => {
    setCheckIn(e.target.value);
    const newDate = new Date(e.target.value);
    updateDate(newDate, setCheckInData);
    const nextDay = new Date(newDate);
    nextDay.setDate(nextDay.getDate() + 1);
    setCheckOut(nextDay.toISOString().split("T")[0]);
    updateDate(nextDay, setCheckOutData);
  };

  const handleCheckOut = (e) => {
    setCheckOut(e.target.value);
    updateDate(new Date(e.target.value), setCheckOutData);
  };

  const handleSearch = () => {
    alert("Searching Hotels...");
  };
 const formatDateData = (date) => {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    return {
      day: date.getDate(),
      month: months[date.getMonth()],
      year: date.getFullYear(),
      dayName: days[date.getDay()]
    };
  };
  const updateRoom = (roomIndex, field, value) => {
    setRooms(prev => prev.map((room, i) => {
      if (i !== roomIndex) return room;
      if (field === "adults") {
        const newVal = Math.min(2, Math.max(1, value)); // max 2 adults
        return { ...room, adults: newVal };
      }
      if (field === "children") {
        const newVal = Math.max(0, value);
        const childAges = [...room.childAges];
        if (newVal > room.children) childAges.push(3);
        else childAges.pop();
        return { ...room, children: newVal, childAges };
      }
      if (field === "childAge") {
        const { index: ageIndex, age } = value;
        const childAges = [...room.childAges];
        childAges[ageIndex] = age;
        return { ...room, childAges };
      }
      return room;
    }));
  };

  const addRoom = () => {
    setRooms(prev => [...prev, { adults: 1, children: 0, childAges: [] }]);
  };

  const removeRoom = (roomIndex) => {
    setRooms(prev => prev.filter((_, i) => i !== roomIndex));
  };

  const totalAdults = rooms.reduce((s, r) => s + r.adults, 0);
  const totalRooms  = rooms.length;

  const getDestinations = async (value) => {
    setSearchText(value);
    if (value.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    try {
      const response = await fetch(
        `https://api.hotel.namantechnolab.com/api/Static/CountryCitySearch?CityName=${value}`
      );
      const data = await response.json();
      console.log(data);
      setSuggestions(data);
      setShowSuggestions(true);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSelectCity = (item) => {
    setCity(item.CityName);
    
   setSearchText(
  `${item.CityName}, ${item.countryname}`
);
           
    setShowSuggestions(false); 
  };

  return (
    <>
     

      <section className="hotel-search-section">
        <h2 className="engHead">Domestic & International Flights</h2>
        <div className="hotel-search-box">

          {/* Top Strip */}
          <div className="hotel-top-strip">
            <span className="star-title">Preferred star rating</span>
            <label><input type="checkbox" /> 1 Star</label>
            <label><input type="checkbox" /> 2 Star</label>
            <label><input type="checkbox" /> 3 Star</label>
            <label><input type="checkbox" /> 4 Star</label>
            <label><input type="checkbox" /> 5 Star</label>
          </div>

          {/* Main Row */}
          <div className="hotel-main-row">

            {/* City */}
            <div className="hotel-col city-col">
              <span className="hotel-label">City or Location</span>
              <div className="hotel-autocomplete">
                <input
                  type="text"
                  placeholder="Search City"
                  value={searchText}
                  onChange={(e) => getDestinations(e.target.value)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="hotel-city-input"
                />

                {showSuggestions && suggestions.length > 0 && (
                  <div className="hotel-suggestion-box">
                    <div className="suggestion-title">SUGGESTIONS</div>
                    {suggestions.map((item, index) => (
                      <div
                        key={index}
                        className="hotel-suggestion-item"
                        onMouseDown={() => handleSelectCity(item)}
                      >
                        <div className="suggestion-icon">📍</div>
                        <div>
                          <div className="city-name">{item.CityName}</div>
                         <div className="country-name">{item.CountryName || item.Country || item.country || ""}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Checkin */}
            <div className="hotel-col date-col">
              <span className="hotel-label">📅 Check-In</span>
              <DatePicker
                selected={checkIn}
                onChange={(date) => {
                  setCheckIn(date);
                  const nextDay = new Date(date);
                  nextDay.setDate(nextDay.getDate() + 1);
                  setCheckOut(nextDay);
                }}
                minDate={new Date()}
                customInput={
                  <div className="date-row">
                    <span className="big-date">{formatDateData(checkIn).day}</span>
                    <div>
                      <div className="month-year">{formatDateData(checkIn).month} {formatDateData(checkIn).year}</div>
                      <div className="day-name">{formatDateData(checkIn).dayName}</div>
                    </div>
                  </div>
                }
              />
            </div>

            {/* Checkout */}
            <div className="hotel-col date-col">
              <span className="hotel-label">📅 Check-Out</span>
              <DatePicker
                selected={checkOut}
                onChange={(date) => setCheckOut(date)}
                minDate={checkIn}
                customInput={
                  <div className="date-row">
                    <span className="big-date">{formatDateData(checkOut).day}</span>
                    <div>
                      <div className="month-year">{formatDateData(checkOut).month} {formatDateData(checkOut).year}</div>
                      <div className="day-name">{formatDateData(checkOut).dayName}</div>
                    </div>
                  </div>
                }
              />
            </div>

            {/* Rooms */}
         {/* Rooms & Guests */}
<div className="hotel-col room-col">
    <span className="hotel-label">Rooms & Guests</span>

    <div
        className="room-text"
        onClick={() => setShowGuestPanel(v => !v)}
        style={{ cursor: "pointer", padding: "12px 15px", background: "#f8f9fa", borderRadius: "8px", border: "1px solid #ddd" }}
    >
        <div style={{ fontSize: "18px", fontWeight: "600" }}>
            <strong style={{ fontSize: "28px" }}>{totalRooms}</strong> Room &nbsp;
            <strong style={{ fontSize: "28px" }}>{totalAdults}</strong> Adults
        </div>
    </div>

    {/* Guest Panel - Screenshot jaisa banaya */}
    {showGuestPanel && (
        <div className="guest-panel" style={{
            position: "absolute",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "12px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
            padding: "20px",
            width: "320px",
            zIndex: 1000,
            marginTop: "8px"
        }}>
            
            {rooms.map((room, rIdx) => (
                <div key={rIdx} style={{ marginBottom: "20px" }}>
                    <div style={{ fontWeight: "600", marginBottom: "12px", fontSize: "16px" }}>
                        Room {rIdx + 1}
                        {rooms.length > 1 && (
                            <button onClick={() => removeRoom(rIdx)} style={{ float: "right", color: "red", border: "none", background: "none" }}>
                                ✕
                            </button>
                        )}
                    </div>

                    {/* Adults */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <div>
                            <div>Adult(s) <span style={{ fontSize: "12px", color: "#666" }}>(max 2)</span></div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <button onClick={() => updateRoom(rIdx, "adults", room.adults - 1)} disabled={room.adults <= 1} style={{ width: "32px", height: "32px", borderRadius: "50%" }}>-</button>
                            <span style={{ fontSize: "18px", fontWeight: "600", width: "20px", textAlign: "center" }}>{room.adults}</span>
                            <button onClick={() => updateRoom(rIdx, "adults", room.adults + 1)} disabled={room.adults >= 2} style={{ width: "32px", height: "32px", borderRadius: "50%" }}>+</button>
                        </div>
                    </div>

                    {/* Children */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                        <div>Child(ren)</div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <button onClick={() => updateRoom(rIdx, "children", room.children - 1)} disabled={room.children <= 0} style={{ width: "32px", height: "32px", borderRadius: "50%" }}>-</button>
                            <span style={{ fontSize: "18px", fontWeight: "600", width: "20px", textAlign: "center" }}>{room.children}</span>
                            <button onClick={() => updateRoom(rIdx, "children", room.children + 1)} style={{ width: "32px", height: "32px", borderRadius: "50%" }}>+</button>
                        </div>
                    </div>

                    {/* Child Ages */}
                    {room.childAges.map((age, aIdx) => (
                        <div key={aIdx} style={{ marginBottom: "10px" }}>
                            <span style={{ fontSize: "14px" }}>Child Age {aIdx + 1}</span>
                            <select value={age} onChange={(e) => updateRoom(rIdx, "childAge", { index: aIdx, age: Number(e.target.value) })} style={{ marginLeft: "10px", padding: "4px" }}>
                                {[...Array(12)].map((_, i) => (
                                    <option key={i} value={i + 1}>{i + 1} yr</option>
                                ))}
                            </select>
                        </div>
                    ))}

                    {rIdx < rooms.length - 1 && <hr style={{ margin: "15px 0" }} />}
                </div>
            ))}

            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button onClick={addRoom} style={{ flex: 1, padding: "10px", background: "#f0f0f0", border: "1px solid #ccc", borderRadius: "6px" }}>
                    + Add Room
                </button>
                <button onClick={() => setShowGuestPanel(false)} style={{ flex: 1, padding: "10px", background: "#ff3b5c", color: "white", border: "none", borderRadius: "6px", fontWeight: "600" }}>
                    Done
                </button>
            </div>
        </div>
    )}
</div>

            {/* Button */}
            <div className="search-btn-wrap">
              <button type="button" className="hotel-search-btn" onClick={handleSearch}>
                SEARCH
              </button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Index;