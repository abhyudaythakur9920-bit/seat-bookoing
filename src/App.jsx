import { useState } from "react";

// Each row has its own price. React learns a seat's price from the ROW it belongs to.
const ROWS = [
  { name: "A", price: 700, seats: 8 },
  { name: "B", price: 500, seats: 8 },
  { name: "C", price: 200, seats: 8 },
];

export default function App() {
  // Stores the ids of selected seats, e.g. ["A1", "C3"]. Empty = all seats available.
  const [selected, setSelected] = useState([]);

  // Called when a checkbox is clicked
  const toggleSeat = (seatId) => {
    setSelected((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId) // uncheck -> remove
        : [...prev, seatId] // check -> add
    );
  };

  // Total: for every selected seat, find its row and add that row's price.
  const total = selected.reduce((sum, seatId) => {
    const rowName = seatId[0]; // "A1" -> "A"
    const row = ROWS.find((r) => r.name === rowName);
    return sum + row.price;
  }, 0);

  return (
    <div className="app">
      <h1>🎭 Theatre Seat Booking</h1>
      <div className="screen">SCREEN</div>

      {ROWS.map((row) => (
        <div className="row" key={row.name}>
          <span className="row-label">
            Row {row.name} <small>₹{row.price}</small>
          </span>
          <div className="seats">
            {Array.from({ length: row.seats }, (_, i) => {
              const seatId = `${row.name}${i + 1}`;
              return (
                <label
                  key={seatId}
                  className={`seat ${selected.includes(seatId) ? "taken" : ""}`}
                  title={`${seatId} - ₹${row.price}`}
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(seatId)}
                    onChange={() => toggleSeat(seatId)}
                  />
                  {i + 1}
                </label>
              );
            })}
          </div>
        </div>
      ))}

      <div className="summary">
        <p>
          Selected seats: {selected.length ? selected.join(", ") : "None"}
        </p>
        <h2>Total: ₹{total}</h2>
      </div>
    </div>
  );
}
