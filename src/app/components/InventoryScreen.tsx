import { useState } from "react";
import { Link } from "react-router";
import { Search, Filter, CheckCircle, AlertCircle, XCircle } from "lucide-react";

const printers = [
  { serialNumber: "HP2023-001", model: "HP LaserJet Pro M404", status: "Available", client: "-", location: "Warehouse" },
  { serialNumber: "HP2023-045", model: "HP LaserJet Pro M404", status: "Issued", client: "Safaricom Ltd", location: "Nairobi HQ" },
  { serialNumber: "EP2023-012", model: "Epson EcoTank L3250", status: "Issued", client: "Kenya Airways", location: "JKIA Office" },
  { serialNumber: "HP2023-089", model: "HP OfficeJet Pro 9015", status: "Under Maintenance", client: "-", location: "Service Center" },
  { serialNumber: "CN2023-034", model: "Canon ImageCLASS MF445dw", status: "Issued", client: "Equity Bank", location: "Westlands Branch" },
  { serialNumber: "HP2023-102", model: "HP LaserJet Pro M404", status: "Available", client: "-", location: "Warehouse" },
  { serialNumber: "EP2023-056", model: "Epson WorkForce WF-7840", status: "Issued", client: "Nation Media", location: "Editorial Dept" },
  { serialNumber: "HP2023-145", model: "HP Color LaserJet Pro M454", status: "Available", client: "-", location: "Warehouse" },
];

export default function InventoryScreen() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredPrinters = printers.filter((printer) => {
    const matchesSearch = printer.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         printer.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         printer.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || printer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Available":
        return <CheckCircle className="text-green-600" size={18} />;
      case "Under Maintenance":
        return <AlertCircle className="text-orange-600" size={18} />;
      default:
        return <XCircle className="text-blue-600" size={18} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-50 text-green-700 border-green-200";
      case "Under Maintenance":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "Issued":
        return "bg-blue-50 text-blue-700 border-blue-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Inventory & Serial Tracking</h1>
        <p className="text-gray-600 mt-1">Manage your printer fleet and track serial numbers</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by serial, model, or client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="text-gray-400" size={20} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All</option>
              <option>Available</option>
              <option>Issued</option>
              <option>Under Maintenance</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Serial Number</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Model</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Client</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Location</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPrinters.map((printer) => (
                <tr key={printer.serialNumber} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-medium text-gray-900">{printer.serialNumber}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{printer.model}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(printer.status)}`}>
                      {getStatusIcon(printer.status)}
                      {printer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{printer.client}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{printer.location}</td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/dashboard/printer/${printer.serialNumber}`}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
        <p>Showing {filteredPrinters.length} of {printers.length} printers</p>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full">
            <CheckCircle size={16} />
            Available: {printers.filter(p => p.status === "Available").length}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
            <XCircle size={16} />
            Issued: {printers.filter(p => p.status === "Issued").length}
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-700 rounded-full">
            <AlertCircle size={16} />
            Maintenance: {printers.filter(p => p.status === "Under Maintenance").length}
          </span>
        </div>
      </div>
    </div>
  );
}
