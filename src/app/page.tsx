export default function Dashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="card">
        <h2 className="text-lg font-semibold mb-2">New Leads</h2>
        <p>Leads captured from email. Convert to jobs.</p>
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold mb-2">Jobs Today</h2>
        <p>Scheduling and dispatch coming next.</p>
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold mb-2">Overdue Invoices</h2>
        <p>Invoice list and Stripe links planned.</p>
      </div>
    </div>
  )
}
