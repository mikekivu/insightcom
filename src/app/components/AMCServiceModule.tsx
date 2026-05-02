import { Calendar, Wrench, Clock, CheckCircle, AlertTriangle } from "lucide-react";

const serviceTickets = [
  {
    id: "T-001",
    client: "Safaricom Ltd",
    printer: "HP2023-045",
    issue: "Toner low warning",
    status: "Open",
    priority: "Medium",
    technician: "Not assigned",
    created: "2026-05-01",
  },
  {
    id: "T-002",
    client: "Kenya Airways",
    printer: "EP2023-012",
    issue: "Paper jam recurring",
    status: "In Progress",
    priority: "High",
    technician: "John Mwangi",
    created: "2026-04-30",
  },
  {
    id: "T-003",
    client: "Equity Bank",
    printer: "CN2023-034",
    issue: "Scheduled maintenance",
    status: "Closed",
    priority: "Low",
    technician: "Sarah Wanjiku",
    created: "2026-04-28",
  },
];

const amcContracts = [
  { client: "Safaricom Ltd", printers: 12, expires: "2026-12-31", status: "Active" },
  { client: "Kenya Airways", printers: 8, expires: "2026-11-15", status: "Active" },
  { client: "Equity Bank", printers: 15, expires: "2026-06-30", status: "Expiring Soon" },
  { client: "Nation Media", printers: 6, expires: "2027-03-20", status: "Active" },
];

export default function AMCServiceModule() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-red-50 text-red-700 border-red-200";
      case "In Progress":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "Closed":
        return "bg-green-50 text-green-700 border-green-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "text-red-600";
      case "Medium":
        return "text-orange-600";
      case "Low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">AMC & Service Management</h1>
        <p className="text-gray-600 mt-1">Track service tickets and maintenance contracts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Open Tickets</h3>
          <p className="text-3xl font-semibold text-gray-900">12</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-50 rounded-lg">
              <Clock className="text-orange-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">In Progress</h3>
          <p className="text-3xl font-semibold text-gray-900">5</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Closed (This Month)</h3>
          <p className="text-3xl font-semibold text-gray-900">28</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Service Tickets</h2>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Create New Ticket
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ticket ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Client</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Issue</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Priority</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Technician</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {serviceTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-medium text-blue-600">{ticket.id}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{ticket.client}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-900">{ticket.issue}</p>
                    <p className="text-xs text-gray-500 mt-1">{ticket.printer}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{ticket.technician}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{ticket.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-50 rounded-lg">
            <Calendar className="text-purple-600" size={24} />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">AMC Contracts</h2>
        </div>

        <div className="space-y-3">
          {amcContracts.map((contract, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div>
                <p className="font-semibold text-gray-900">{contract.client}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {contract.printers} printers | Expires: {contract.expires}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  contract.status === "Active"
                    ? "bg-green-50 text-green-700"
                    : "bg-orange-50 text-orange-700"
                }`}>
                  {contract.status}
                </span>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
