export default function DashboardShell({ title, children }) {
  return (
    <div className="dashboard-shell">
      <header className="dashboard-shell__header">
        <h1>{title}</h1>
      </header>
      <section className="dashboard-shell__content">{children}</section>
    </div>
  )
}
