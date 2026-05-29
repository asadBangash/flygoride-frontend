import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const passengerMenu = [
  { icon: "🏠", label: "Dashboard", path: "/passenger" },
  { icon: "🚕", label: "Book Ride", path: "/passenger/book" },
  { icon: "📍", label: "Live Tracking", path: "/passenger/tracking" },
  { icon: "🧾", label: "My Trips", path: "/passenger/trips" },
  { icon: "💳", label: "Wallet", path: "/passenger/wallet" },
  { icon: "🎧", label: "Support", path: "/passenger/support" },
];
export default function PassengerLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar title="Passenger Panel" menu={passengerMenu} />
      <main className="main-content">
        <Topbar title="Passenger Dashboard" />
        {children}
      </main>
    </div>
  );
}