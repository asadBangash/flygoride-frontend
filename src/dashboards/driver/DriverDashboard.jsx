import DriverLayout from "../../layouts/DriverLayout";
import "./DriverDashboard.css";

const stats = [
  ["🚗", "Today's Trips", "12", "Completed rides", "green"],
  ["💳", "Earnings", "Rs 4,850", "Today", "blue"],
  ["⭐", "Rating", "4.8", "Excellent", "yellow"],
  ["📋", "Requests", "3", "Nearby rides", "purple"],
];

const earnings = [
  ["Today", "Rs 4,850"],
  ["This Week", "Rs 27,600"],
  ["This Month", "Rs 96,400"],
];

export default function DriverDashboard() {
  return (
    <DriverLayout>
      <div className="driver-page">
        <section className="driver-hero">
          <div>
            <span>Driver Dashboard</span>
            <h1>Welcome back, Usman 👋</h1>
            <p>Accept ride requests, track earnings, manage verification, and improve performance.</p>
          </div>

          <button className="online-btn">● Go Online</button>
        </section>

        <section className="driver-stats">
          {stats.map(([icon, title, value, note, color]) => (
            <div className={`driver-stat-card ${color}`} key={title}>
              <div className="stat-icon">{icon}</div>
              <p>{title}</p>
              <h2>{value}</h2>
              <span>{note}</span>
            </div>
          ))}
        </section>

        <section className="driver-dashboard-grid">
          <div className="driver-panel trip-request-panel">
            <div className="panel-title">
              <div>
                <span className="title-bar"></span>
                <h3>New Trip Request</h3>
              </div>
              <strong>Rs 320</strong>
            </div>

            <div className="trip-layout">
              <div className="driver-map">
                <div className="map-grid"></div>
                <div className="map-route"></div>
                <div className="pin pickup">●</div>
                <div className="pin drop">●</div>
              </div>

              <div className="trip-details">
                <div className="passenger-card">
                  <div className="avatar">A</div>
                  <div>
                    <b>Ahmad Khan</b>
                    <p>Passenger · 4.9 ⭐</p>
                  </div>
                </div>

                <div className="detail-row">
                  <span>📍</span>
                  <div>
                    <b>Pickup</b>
                    <p>Hayatabad Phase 5</p>
                  </div>
                </div>

                <div className="detail-row">
                  <span>🏁</span>
                  <div>
                    <b>Dropoff</b>
                    <p>Saddar, Peshawar</p>
                  </div>
                </div>

                <div className="trip-meta">
                  <div><b>5.2 km</b><p>Distance</p></div>
                  <div><b>12 min</b><p>ETA</p></div>
                  <div><b>Cash</b><p>Payment</p></div>
                </div>
              </div>
            </div>

            <div className="trip-actions">
              <button className="accept-btn">✓ Accept Ride</button>
              <button className="reject-btn">× Reject</button>
            </div>
          </div>

          <div className="driver-panel verify-panel">
            <div className="panel-title">
              <div>
                <span className="title-bar blue"></span>
                <h3>Verification Progress</h3>
              </div>
              <strong>75%</strong>
            </div>

            <div className="progress-track">
              <div className="progress-fill"></div>
            </div>

            <div className="verify-steps">
              <div className="done">✅ CNIC Approved</div>
              <div className="done">✅ License Approved</div>
              <div className="active">⏳ Vehicle Review</div>
              <div>🔒 Final Approval</div>
            </div>

            <div className="verify-note">
              Complete remaining verification to receive more high-value rides.
            </div>
          </div>

          <div className="driver-panel earnings-panel">
            <div className="panel-title">
              <div>
                <span className="title-bar"></span>
                <h3>Earnings Summary</h3>
              </div>
            </div>

            {earnings.map(([label, amount]) => (
              <div className="earning-row" key={label}>
                <span>{label}</span>
                <b>{amount}</b>
              </div>
            ))}

            <button className="withdraw-btn">Withdraw Earnings</button>
          </div>

          <div className="driver-panel safety-panel">
            <div className="panel-title">
              <div>
                <span className="title-bar red"></span>
                <h3>Support & Safety</h3>
              </div>
            </div>

            <button>🚨 Emergency SOS</button>
            <button>🎧 Contact Support</button>
            <button>📝 Report Issue</button>
          </div>
        </section>
      </div>
    </DriverLayout>
  );
}