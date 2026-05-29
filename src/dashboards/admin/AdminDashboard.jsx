import "./AdminDashboard.css";

const menuItems = [
  ["📊", "Dashboard", true],
  ["📍", "Live Monitoring"],
  ["🚕", "Rides"],
  ["👥", "Users"],
  ["🪪", "Drivers"],
  ["🚗", "Fleet"],
  ["💳", "Payments"],
  ["📈", "Reports"],
  ["🎧", "Support"],
  ["⚙️", "Settings"],
];

const stats = [
  ["Active Rides", "128", "+12 today"],
  ["Online Drivers", "84", "Live now"],
  ["Pending Verifications", "17", "Needs review"],
  ["Today Revenue", "Rs 42.5K", "+8.4%"],
];

const steps = ["Personal Info", "CNIC Upload", "License Upload", "Vehicle Verification", "Final Review"];

const drivers = [
  ["Usman Khan", "Car Driver", "CNIC Pending", "2/5"],
  ["Ali Rehman", "Bike Driver", "License Review", "3/5"],
  ["Hamza Noor", "Auto Driver", "Vehicle Review", "4/5"],
];

export default function AdminDashboard() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="brand">
          <img src="/assets/images/flygoride_logo.png" className="brand-logo" alt="FlyGoRide" />
          <span>FlyGoRide</span>
        </div>

        <div className="sidebar-search">
          <input placeholder="Search menu..." />
        </div>

        <div className="menu-group">
          <p>Main Navigation</p>
          {menuItems.map(([icon, label, active]) => (
            <button key={label} className={`menu-item ${active ? "active" : ""}`}>
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <button className="logout-btn">↪ Logout</button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Modern HCI-based control center for FlyGoRide operations.</p>
          </div>
          <div className="top-actions">
            <button>🔔 Notifications</button>
            <button className="primary-btn">+ Add Driver</button>
          </div>
        </header>

        <section className="stats-grid">
          {stats.map(([label, value, note]) => (
            <article className="stat-card" key={label}>
              <p>{label}</p>
              <h2>{value}</h2>
              <span>{note}</span>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <div className="panel large-panel">
            <div className="panel-header">
              <div>
                <h3>Driver Verification Workflow</h3>
                <p>Step-by-step approval reduces admin confusion and long scrolling.</p>
              </div>
              <button className="secondary-btn">Open Queue</button>
            </div>

            <div className="stepper">
              {steps.map((step, index) => (
                <div className="step" key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>

            <div className="driver-table">
              <div className="table-row table-head">
                <span>Driver</span><span>Type</span><span>Status</span><span>Progress</span><span>Action</span>
              </div>
              {drivers.map(([name, type, status, progress]) => (
                <div className="table-row" key={name}>
                  <span>{name}</span>
                  <span>{type}</span>
                  <span className="badge">{status}</span>
                  <span>{progress}</span>
                  <button className="review-btn">Review</button>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>Quick Actions</h3>
            <div className="quick-actions">
              <button>Approve Driver</button>
              <button>View Live Trips</button>
              <button>Open Complaints</button>
              <button>Generate Report</button>
            </div>
          </div>

          <div className="panel">
            <h3>HCI Improvements Applied</h3>
            <ul className="hci-list">
              <li>Reduced sidebar overload</li>
              <li>Grouped related modules</li>
              <li>Clear workflow for approvals</li>
              <li>One primary action per section</li>
              <li>Friendly visual feedback</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}