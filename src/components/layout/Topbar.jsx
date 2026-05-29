export default function Topbar({ title }) {
  return (
    <header className="topbar">
      <h2>{title}</h2>

      <div className="topbar-profile">
        <button className="icon-btn">🔔</button>
        <div className="profile-avatar">👤</div>
        <div>
          <strong>Usman Khan</strong>
          <span>Driver</span>
        </div>
        <span>⌄</span>
      </div>
    </header>
  );
}