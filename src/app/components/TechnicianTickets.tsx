export default function TechnicianTickets() {
  const tickets = [
    { id: "T-002", client: "Kenya Airways", printer: "EP2023-012", status: "In Progress", priority: "High", issue: "Paper jam recurring" },
    { id: "T-007", client: "Safaricom Ltd", printer: "HP2023-045", status: "Open", priority: "Medium", issue: "Toner low warning" },
    { id: "T-012", client: "Equity Bank", printer: "CN2023-034", status: "Open", priority: "Low", issue: "Scheduled maintenance" },
    { id: "T-015", client: "Nation Media", printer: "EP2023-056", status: "Completed", priority: "High", issue: "Print quality issues" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">My Assigned Tickets</h1>
        <p className="text-gray-600 mt-1">Track and manage your service assignments</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-lg font-semibold text-blue-600">{ticket.id}</span>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    ticket.priority === "High" ? "bg-red-100 text-red-700" :
                    ticket.priority === "Medium" ? "bg-orange-100 text-orange-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {ticket.priority} Priority
                  </span>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    ticket.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                    ticket.status === "Open" ? "bg-yellow-100 text-yellow-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {ticket.status}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{ticket.client}</h3>
                <p className="text-gray-600">{ticket.issue}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Printer:</span> {ticket.printer}
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
