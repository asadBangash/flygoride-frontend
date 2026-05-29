import PassengerLayout from "../../layouts/PassengerLayout";
import "./PassengerDashboard.css";

const rideOptions = [
  { name: "Mini", price: "Rs 200", icon: "🚗" },
  { name: "Sedan", price: "Rs 350", icon: "🚕", active: true },
  { name: "SUV", price: "Rs 550", icon: "🚙" },
  { name: "Luxury", price: "Rs 850", icon: "✨" },
];

const trips = [
  ["Home → Airport", "May 14, 10:30 AM", "Rs 1,250", "Completed"],
  ["Mall → Home", "May 13, 06:20 PM", "Rs 420", "Completed"],
  ["Office → Downtown", "May 12, 09:10 PM", "Rs 650", "Completed"],
];

export default function PassengerDashboard() {
  return (
    <PassengerLayout>
      <div className="passenger-page">
        <section className="passenger-hero">
          <div>
            <span>Passenger Dashboard</span>
            <h1>Where do you want to go?</h1>
            <p>Book a ride, track your driver, manage payments, and view recent trips.</p>
          </div>

          <button className="book-btn">Book New Ride</button>
        </section>

        <section className="passenger-grid-main">
          <div className="map-panel">
            <div className="map-search-card">
              <h3>Where to?</h3>

              <div className="location-input">
                <span>🔍</span>
                <input placeholder="Enter destination" />
              </div>

              <div className="place-row">
                <span>🏠</span>
                <div>
                  <b>Home</b>
                  <p>123 Main St, Peshawar</p>
                </div>
              </div>

              <div className="place-row">
                <span>🏢</span>
                <div>
                  <b>Work</b>
                  <p>University Road, Peshawar</p>
                </div>
              </div>

              <div className="place-row">
                <span>✈️</span>
                <div>
                  <b>Airport</b>
                  <p>Bacha Khan Airport</p>
                </div>
              </div>

              <button className="add-fav-btn">＋ Add Favorite</button>
            </div>

            <div className="map-visual">
              <div className="map-pin start">●</div>
              <div className="map-pin end">●</div>
              <div className="map-route"></div>
            </div>
          </div>

          <div className="booking-panel">
            <h3>Book a Ride Now</h3>

            <div className="ride-options">
              {rideOptions.map((item) => (
                <button className={item.active ? "ride-card active" : "ride-card"} key={item.name}>
                  <span>{item.icon}</span>
                  <b>{item.name}</b>
                  <p>{item.price}</p>
                </button>
              ))}
            </div>

            <div className="payment-row">
              <select>
                <option>Cash</option>
                <option>Wallet</option>
                <option>Card</option>
              </select>
              <input value="•••• 4242" readOnly />
            </div>

            <button className="confirm-ride-btn">Confirm Ride</button>
          </div>

          <div className="recent-panel">
            <div className="panel-heading">
              <h3>Recent Rides</h3>
              <button>View All</button>
            </div>

            {trips.map(([route, date, price, status]) => (
              <div className="trip-row" key={route}>
                <div>
                  <b>{route}</b>
                  <p>{date}</p>
                </div>
                <strong>{price}</strong>
                <span>{status}</span>
              </div>
            ))}
          </div>

          <div className="wallet-panel">
            <div>
              <h3>Wallet Balance</h3>
              <h2>Rs 3,560</h2>
            </div>
            <button>Add Money</button>

            <div className="wallet-history">
              <p><span>✅ Ride Payment</span><b>-Rs 420</b></p>
              <p><span>✅ Add Money</span><b>+Rs 1,000</b></p>
            </div>
          </div>
        </section>
      </div>
    </PassengerLayout>
  );
}