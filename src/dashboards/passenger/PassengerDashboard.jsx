import PassengerLayout from "../../layouts/PassengerLayout";
import StatCard from "../../components/ui/StatCard";
import DashboardCard from "../../components/ui/DashboardCard";
import "./PassengerDashboard.css";

export default function PassengerDashboard() {
  return (
    <PassengerLayout>
      <div className="passenger-page">
        <div className="passenger-hero">
          <div>
            <h1>Where do you want to go?</h1>
            <p>Book rides faster with a clean step-by-step experience.</p>
          </div>
          <button className="book-btn">Book New Ride</button>
        </div>

        <div className="stats-grid">
          <StatCard title="Total Trips" value="28" note="All time" />
          <StatCard title="Saved Places" value="5" note="Home, Work" />
          <StatCard title="Wallet Balance" value="Rs 1,250" note="Available" />
          <StatCard title="Active Ride" value="1" note="Tracking live" />
        </div>

        <div className="passenger-grid">
          <DashboardCard title="Book Ride Flow">
            <div className="booking-steps">
              <span className="active">1. Pickup</span>
              <span>2. Destination</span>
              <span>3. Vehicle</span>
              <span>4. Fare</span>
              <span>5. Confirm</span>
            </div>
          </DashboardCard>

          <DashboardCard title="Live Ride Status">
            <p><strong>Driver:</strong> Usman Khan</p>
            <p><strong>Vehicle:</strong> Toyota Corolla</p>
            <p><strong>ETA:</strong> 6 minutes</p>
            <button className="track-btn">Track Ride</button>
          </DashboardCard>

          <DashboardCard title="Recent Trips">
            <p>Hayatabad → Saddar — Rs 320</p>
            <p>University Road → Mall Road — Rs 410</p>
            <p>Home → Office — Rs 260</p>
          </DashboardCard>

          <DashboardCard title="Support">
            <div className="quick-actions">
              <button>Contact Driver</button>
              <button>Report Issue</button>
              <button>Emergency Help</button>
            </div>
          </DashboardCard>
        </div>
      </div>
    </PassengerLayout>
  );
}