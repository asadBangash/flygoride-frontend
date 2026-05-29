import "./AdminDashboard.css";

const tabs = ["Overview", "Verification", "Live Rides", "Payments", "Complaints", "Reports"];

const menuItems = [
  ["📊", "Overview", true],
  ["📍", "Live Monitoring"],
  ["🚕", "Rides"],
  ["👥", "Passengers"],
  ["🪪", "Driver Verification"],
  ["🚗", "Fleet"],
  ["💳", "Payments"],
  ["📈", "Reports"],
  ["🎧", "Support"],
  ["⚙️", "Settings"],
];

const stats = [
  ["🚕", "Active Rides", "128", "+12 today"],
  ["🟢", "Online Drivers", "84", "Live now"],
  ["🪪", "Pending Verification", "17", "Needs review"],
  ["💰", "Today Revenue", "Rs 42.5K", "+8.4%"],
];

const drivers = [
  ["Usman Khan", "Car Driver", "CNIC Pending", "2/5"],
  ["Ali Rehman", "Bike Driver", "License Review", "3/5"],
  ["Hamza Noor", "Auto Driver", "Vehicle Review", "4/5"],
];

export default function AdminDashboard() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src="/assets/images/flygoride_logo.png" alt="FlyGoRide" />
          <div>
            <h2>FlyGoRide</h2>
            <p>Admin Panel</p>
          </div>
        </div>

        <input className="admin-search" placeholder="Search menu..." />

        <p className="menu-title">Main Navigation</p>

        <div className="admin-menu">
          {menuItems.map(([icon, label, active]) => (
            <button className={active ? "active" : ""} key={label}>
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <button className="admin-logout">↪ Logout</button>
      </aside>

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <span>Operations Center</span>
            <h1>Admin Dashboard</h1>
            <p>Monitor rides, revenue, verification, support, and system activity.</p>
          </div>

          <div className="admin-header-actions">
            <button className="bell-btn">🔔</button>
            <button className="add-btn">+ Add Driver</button>
          </div>
        </header>

        <div className="admin-tabs">
          {tabs.map((tab, index) => (
            <button className={index === 0 ? "active" : ""} key={tab}>
              {tab}
            </button>
          ))}
        </div>

        <section className="admin-stats">
          {stats.map(([icon, title, value, note]) => (
            <article className="admin-stat-card" key={title}>
              <div className="stat-icon">{icon}</div>
              <p>{title}</p>
              <h2>{value}</h2>
              <span>{note}</span>
            </article>
          ))}
        </section>

        <section className="admin-main-grid">
          <div className="admin-card large">
            <div className="card-head">
              <div>
                <h3>Live Ride Monitoring</h3>
                <p>Real-time map overview of active rides and online drivers.</p>
              </div>
              <button>Open Map</button>
            </div>

            <div className="premium-map">
              <div className="route-line one"></div>
              <div className="route-line two"></div>
              <span className="map-dot green">●</span>
              <span className="map-dot blue">●</span>
              <span className="map-dot red">●</span>

              <div className="map-card">
                <strong>128 Active Rides</strong>
                <p>84 online drivers · 6 alerts</p>
              </div>
            </div>
          </div>

          <div className="admin-card">
            <h3>Quick Actions</h3>
            <div className="quick-actions">
              <button>✅ Approve Driver</button>
              <button>📍 View Live Trips</button>
              <button>🎧 Open Complaints</button>
              <button>📊 Generate Report</button>
            </div>
          </div>

          <div className="admin-card wide">
            <div className="card-head">
              <div>
                <h3>Driver Verification Queue</h3>
                <p>Step-by-step review avoids long scrolling and confusion.</p>
              </div>
              <button>View All</button>
            </div>

            <div className="driver-table">
              <div className="driver-row head">
                <span>Driver</span>
                <span>Type</span>
                <span>Status</span>
                <span>Progress</span>
                <span>Action</span>
              </div>

              {drivers.map(([name, type, status, progress]) => (
                <div className="driver-row" key={name}>
                  <span className="driver-name">{name}</span>
                  <span>{type}</span>
                  <span className="status-badge">{status}</span>
                  <span>{progress}</span>
                  <button>Review</button>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <h3>Support Tickets</h3>

            <div className="ticket-row">
              <div><b>Ride delay</b><p>Passenger</p></div>
              <span>High</span>
            </div>

            <div className="ticket-row">
              <div><b>Payment issue</b><p>Driver</p></div>
              <span>Medium</span>
            </div>

            <div className="ticket-row">
              <div><b>Vehicle mismatch</b><p>Passenger</p></div>
              <span>Low</span>
            </div>
          </div>

          <div className="admin-card">
            <h3>Revenue Overview</h3>
            <div className="bar-chart">
              <span style={{ height: "45%" }}></span>
              <span style={{ height: "70%" }}></span>
              <span style={{ height: "55%" }}></span>
              <span style={{ height: "85%" }}></span>
              <span style={{ height: "62%" }}></span>
              <span style={{ height: "95%" }}></span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}