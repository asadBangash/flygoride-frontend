import { NavLink } from "react-router-dom";

export default function Sidebar({ title, menu }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/assets/images/flygoride_logo.png" alt="FlyGoRide" />
        <div>
          <h2>{title}</h2>
          <p>FlyGoRide</p>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menu.map((item) => (
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? "active" : ""}`
            }
            key={item.label}
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}