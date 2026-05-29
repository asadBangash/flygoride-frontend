import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const driverMenu = [
  { icon: "📊", label: "Dashboard", path: "/driver" },
  { icon: "🚕", label: "Trip Requests", path: "/driver/requests" },
  { icon: "🧾", label: "My Trips", path: "/driver/trips" },
  { icon: "💳", label: "Wallet", path: "/driver/wallet" },
  { icon: "🪪", label: "Documents", path: "/driver/documents" },
  { icon: "🎧", label: "Support", path: "/driver/support" },
];

export default function DriverLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar title="Driver Panel" menu={driverMenu} />
      <main className="main-content">
        <Topbar title="Driver Dashboard" />
        {children}
      </main>
    </div>
  );
}