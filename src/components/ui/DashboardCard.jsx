export default function DashboardCard({ title, children }) {
  return (
    <section className="dashboard-card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}