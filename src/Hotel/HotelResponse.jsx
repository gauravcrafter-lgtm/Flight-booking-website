import React, { useState } from 'react';

const HotelResponse = () => {
  const [showModify, setShowModify] = useState(false);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [selectedStars, setSelectedStars] = useState([]);

  const [hotels] = useState([
    {
      id: 1,
      name: "Hotel Solitaire",
      rating: 3,
      address: "Near Intl Airport, Opp. Apt. colony, Mumbai, 400099",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
      price: 5453,
      freeBreakfast: true,
      freeCancellation: true,
    },
  ]);

  const toggleStar = (star) => {
    setSelectedStars(prev =>
      prev.includes(star) ? prev.filter(s => s !== star) : [...prev, star]
    );
  };

  const filteredHotels = hotels.filter(h => {
    if (h.price > maxPrice) return false;
    if (selectedStars.length > 0 && !selectedStars.includes(h.rating)) return false;
    return true;
  });

  // ── Styles ──────────────────────────────────────────────────────────────────
  const s = {
    page:         { fontFamily: "'Segoe UI', sans-serif", background: "#EEF2F7", minHeight: "100vh" },

    // Top bar
    topBar:       { background: "#034494", padding: "10px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 },
    topMeta:      { display: "flex", flex: 1, flexWrap: "wrap", gap: 0 },
    metaItem:     { flex: 1, minWidth: 120, display: "flex", flexDirection: "column", gap: 2 },
    metaLabel:    { fontSize: 11, color: "#ffffff", fontWeight: 700, letterSpacing: ".3px" },
    metaVal:      { fontSize: 12, color: "#ffffffcc" },
    modifyBtn:    { background: "#e8192c", color: "#fff", border: "none", borderRadius: 6, padding: "8px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" },

    // Modify panel
    modPanel:     { background: "#fff", borderBottom: "1px solid #dde3ed", padding: "16px 24px" },
    starRow:      { display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" },
    starChk:      { display: "flex", alignItems: "center", gap: 4, fontSize: 13, cursor: "pointer" },
    searchRow:    { display: "grid", gridTemplateColumns: "2fr 1fr 1fr auto", gap: 10 },
    fieldBox:     { display: "flex", flexDirection: "column", gap: 4 },
    fieldLbl:     { fontSize: 11, color: "#9295A4", textTransform: "uppercase", letterSpacing: ".5px", fontWeight: 600 },
    fieldInput:   { border: "1px solid #dde3ed", borderRadius: 8, padding: "9px 12px", fontSize: 14, fontWeight: 600, outline: "none" },
    searchBtn:    { background: "#034494", color: "#fff", border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer", alignSelf: "end" },

    // Main area
    mainArea:     { display: "flex", gap: 14, padding: "16px 24px" },

    // Filter panel
    filterCard:   { width: 220, flexShrink: 0, background: "#fff", border: "1px solid #dde3ed", borderRadius: 10, alignSelf: "start", overflow: "hidden" },
    filterHead:   { padding: "12px 14px", borderBottom: "1px solid #eef0f5", display: "flex", justifyContent: "center" },
    clearBtn:     { background: "#034494", color: "#fff", border: "none", borderRadius: 6, padding: "6px 20px", fontSize: 12, fontWeight: 600, cursor: "pointer" },
    filterSec:    { padding: "14px", borderBottom: "1px solid #eef0f5" },
    filterTitle:  { fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 10 },
    filterLabel:  { display: "flex", alignItems: "center", gap: 6, padding: "3px 0", fontSize: 13, cursor: "pointer" },

    // Results
    resultsArea:  { flex: 1, minWidth: 0 },
    resultsHead:  { fontSize: 15, fontWeight: 700, color: "#1a1a2e", marginBottom: 12 },

    // Hotel card
    hotelCard:    { background: "#fff", border: "1px solid #dde3ed", borderRadius: 10, marginBottom: 12, overflow: "hidden", display: "flex" },
    hotelImg:     { width: 200, flexShrink: 0, objectFit: "cover", display: "block" },
    hotelBody:    { flex: 1, padding: "16px", display: "flex", justifyContent: "space-between", gap: 10 },
    hotelLeft:    { flex: 1 },
    hotelName:    { fontSize: 17, fontWeight: 700, color: "#1a1a2e", marginBottom: 4 },
    stars:        { color: "#f5a623", fontSize: 14, marginBottom: 6 },
    hotelAddr:    { fontSize: 12, color: "#6B6F80", marginBottom: 10 },
    badgeRow:     { display: "flex", gap: 8, flexWrap: "wrap" },
    badgeGreen:   { background: "#e6f4ea", color: "#1a7a36", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 },
    badgeBlue:    { background: "#e8f0fe", color: "#034494", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 },
    hotelRight:   { display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between", minWidth: 140 },
    priceLabel:   { fontSize: 11, color: "#9295A4" },
    priceAmt:     { fontSize: 22, fontWeight: 800, color: "#1a1a2e" },
    perNight:     { fontSize: 11, color: "#9295A4", marginTop: 2 },
    bookBtn:      { background: "#034494", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", width: "100%" },

    noResult:     { textAlign: "center", padding: "40px", color: "#9295A4", background: "#fff", borderRadius: 10, border: "1px solid #dde3ed" },
  };

  return (
    <div style={s.page}>

      {/* ── TOP BAR ─────────────────────────────────────────────────────────── */}
      <div style={s.topBar}>
        <div style={s.topMeta}>
          <div style={s.metaItem}>
            <span style={s.metaLabel}>📍 Place</span>
            <span style={s.metaVal}>Mumbai</span>
          </div>
          <div style={s.metaItem}>
            <span style={s.metaLabel}>📅 Check In</span>
            <span style={s.metaVal}>Fri, 29 May 2026</span>
          </div>
          <div style={s.metaItem}>
            <span style={s.metaLabel}>📅 Check Out</span>
            <span style={s.metaVal}>Sun, 31 May 2026</span>
          </div>
          <div style={s.metaItem}>
            <span style={s.metaLabel}>Rooms & Guests</span>
            <span style={s.metaVal}>1 Room, 1 Adult</span>
          </div>
        </div>
        <button style={s.modifyBtn} onClick={() => setShowModify(v => !v)}>
          ✎ Modify {showModify ? "▲" : "▼"}
        </button>
      </div>

      {/* ── MODIFY PANEL ────────────────────────────────────────────────────── */}
      {showModify && (
        <div style={s.modPanel}>
          {/* Star Rating */}
          <div style={s.starRow}>
            <span style={{ fontSize: 13, color: "#555", fontWeight: 600 }}>Preferred star rating:</span>
            {[1, 2, 3, 4, 5].map(star => (
              <label key={star} style={s.starChk}>
                <input type="checkbox" style={{ accentColor: "#034494" }} />
                {star} Star
              </label>
            ))}
          </div>

          {/* Search Row */}
          <div style={s.searchRow}>
            <div style={s.fieldBox}>
              <label style={s.fieldLbl}>City or Location</label>
              <input style={s.fieldInput} type="text" defaultValue="Mumbai" />
            </div>
            <div style={s.fieldBox}>
              <label style={s.fieldLbl}>Check-In</label>
              <input style={s.fieldInput} type="date" defaultValue="2026-05-29" />
            </div>
            <div style={s.fieldBox}>
              <label style={s.fieldLbl}>Check-Out</label>
              <input style={s.fieldInput} type="date" defaultValue="2026-05-31" />
            </div>
            <button style={s.searchBtn}>SEARCH</button>
          </div>
        </div>
      )}

      {/* ── MAIN CONTENT ────────────────────────────────────────────────────── */}
      <div style={s.mainArea}>

        {/* ── FILTER SIDEBAR ──────────────────────────────────────────────── */}
        <div style={s.filterCard}>
          <div style={s.filterHead}>
            <button style={s.clearBtn} onClick={() => { setSelectedStars([]); setMaxPrice(15000); }}>
              🔄 Clear All
            </button>
          </div>

          {/* Star Rating Filter */}
          <div style={s.filterSec}>
            <div style={s.filterTitle}>Star Rating</div>
            {[5, 4, 3, 2, 1].map(r => (
              <label key={r} style={s.filterLabel}>
                <input
                  type="checkbox"
                  checked={selectedStars.includes(r)}
                  onChange={() => toggleStar(r)}
                  style={{ accentColor: "#034494" }}
                />
                <span style={{ color: "#f5a623" }}>{'★'.repeat(r)}</span>
              </label>
            ))}
          </div>

          {/* Price Range */}
          <div style={{ ...s.filterSec, borderBottom: "none" }}>
            <div style={s.filterTitle}>Price Range (₹)</div>
            <input
              type="range" min={1000} max={15000} step={500}
              value={maxPrice}
              onChange={e => setMaxPrice(+e.target.value)}
              style={{ width: "100%", accentColor: "#034494" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B6F80", marginTop: 4 }}>
              <span>₹1,000</span>
              <span>₹{maxPrice.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>

        {/* ── HOTEL RESULTS ───────────────────────────────────────────────── */}
        <div style={s.resultsArea}>
          <div style={s.resultsHead}>{filteredHotels.length} Hotels found</div>
          {filteredHotels.length === 0 ? (
            <div style={s.noResult}>No hotels match your filters. Try clearing some filters.</div>
          ) : (
            filteredHotels.map(hotel => (
              <div key={hotel.id} style={s.hotelCard}>
                <img src={hotel.image} alt={hotel.name} style={s.hotelImg} />
                <div style={s.hotelBody}>
                  <div style={s.hotelLeft}>
                    <div style={s.hotelName}>{hotel.name}</div>
                    <div style={s.stars}>{'★'.repeat(hotel.rating)}{'☆'.repeat(5 - hotel.rating)}</div>
                    <div style={s.hotelAddr}>📍 {hotel.address}</div>
                    <div style={s.badgeRow}>
                      {hotel.freeBreakfast && <span style={s.badgeGreen}>🍳 Free Breakfast</span>}
                      {hotel.freeCancellation && <span style={s.badgeBlue}>✓ Free Cancellation</span>}
                    </div>
                  </div>

                  <div style={s.hotelRight}>
                    <div style={{ textAlign: "right" }}>
                      <div style={s.priceLabel}>Starting from</div>
                      <div style={s.priceAmt}>₹{hotel.price.toLocaleString("en-IN")}</div>
                      <div style={s.perNight}>Price for 1 Night</div>
                    </div>
                    <button style={s.bookBtn}>View Rooms</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default HotelResponse;