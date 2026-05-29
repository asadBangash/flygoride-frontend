import DriverLayout from "../../layouts/DriverLayout";
import "./DriverDashboard.css";

export default function DriverDashboard() {
  return (
    <DriverLayout>
      <div className="driver-page">
        <section className="driver-hero">
          <div>
            <h1>Welcome back, Usman! 👋</h1>
            <p>Manage rides, earnings, verification, support, and performance.</p>
          </div>
          <button className="online-btn">● Go Online</button>
        </section>

        <section className="driver-stats">
          <div className="driver-stat-card green">
            <div className="stat-icon">🚗</div>
            <p>Today's Trips</p>
            <h2>12</h2>
            <span>Completed rides</span>
          </div>

          <div className="driver-stat-card blue">
            <div className="stat-icon">💳</div>
            <p>Earnings</p>
            <h2>Rs 4,850</h2>
            <span>Today</span>
          </div>

          <div className="driver-stat-card yellow">
            <div className="stat-icon">⭐</div>
            <p>Rating</p>
            <h2>4.8</h2>
            <span>Excellent</span>
          </div>

          <div className="driver-stat-card purple">
            <div className="stat-icon">📋</div>
            <p>Pending Requests</p>
            <h2>3</h2>
            <span>Nearby rides</span>
          </div>
        </section>

        <section className="driver-main-grid">
          <div className="driver-panel">
            <h3><span></span>Trip Request</h3>

            <div className="trip-content">
              <div className="mini-map">
                <div className="map-line"></div>
                <div className="pin start">●</div>
                <div className="pin end">●</div>
              </div>

              <div className="trip-info">
                <p><b>Passenger:</b> Ahmad Khan</p>
                <p><b>Pickup:</b> Hayatabad</p>
                <p><b>Dropoff:</b> Saddar</p>
                <p><b>Fare:</b> Rs 320</p>
              </div>
            </div>

            <div className="trip-actions">
              <button className="accept-btn">✓ Accept</button>
              <button className="reject-btn">× Reject</button>
            </div>
          </div>

          <div className="driver-panel">
            <h3><span className="blue-line"></span>Verification Progress</h3>

            <div className="progress-row">
              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>
              <strong>75%</strong>
            </div>

            <div className="verify-list">
              <div className="verify-item">✅ CNIC Approved</div>
              <div className="verify-item">✅ License Approved</div>
              <div className="verify-note">
                ℹ️ You are almost verified. Complete remaining steps to start receiving more rides.
              </div>
            </div>
          </div>
        </section>
      </div>
    </DriverLayout>
  );
}