import { Link } from "react-router";
import { Printer, TrendingUp, AlertCircle, CreditCard, FileText, Wrench, CheckCircle, LogOut } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const usageData = [
  { month: "Nov", pages: 15200 },
  { month: "Dec", pages: 17300 },
  { month: "Jan", pages: 16800 },
  { month: "Feb", pages: 18500 },
  { month: "Mar", pages: 19200 },
  { month: "Apr", pages: 18900 },
];

const myPrinters = [
  { serial: "HP2023-045", location: "3rd Floor - Accounts", status: "healthy", toner: 75, pages: 31700 },
  { serial: "HP2023-089", location: "2nd Floor - HR", status: "warning", toner: 15, pages: 28450 },
  { serial: "EP2023-012", location: "1st Floor - Reception", status: "healthy", toner: 85, pages: 12300 },
];

export default function CustomerPortal() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Welcome, Safaricom Ltd</h1>
            <p className="text-blue-100 mt-2">Your Print Management Dashboard</p>
          </div>
          <Link to="/" className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur">
            <LogOut size={20} />
            <span>Sign Out</span>
          </Link>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Fleet Health</h3>
            <p className="text-3xl font-semibold text-gray-900">95%</p>
            <p className="text-sm text-green-600 mt-1">All systems operational</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Printer className="text-blue-600" size={24} />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Active Printers</h3>
            <p className="text-3xl font-semibold text-gray-900">12</p>
            <p className="text-sm text-gray-600 mt-1">Across 3 locations</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-50 rounded-lg">
                <TrendingUp className="text-purple-600" size={24} />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">This Month</h3>
            <p className="text-3xl font-semibold text-gray-900">18.9K</p>
            <p className="text-sm text-gray-600 mt-1">Pages printed</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-50 rounded-lg">
                <CreditCard className="text-red-600" size={24} />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Outstanding Balance</h3>
            <p className="text-3xl font-semibold text-gray-900">KSh 0</p>
            <p className="text-sm text-green-600 mt-1">All paid</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Tracker</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Bar key="pages-bar" dataKey="pages" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/dashboard/invoice/latest"
                className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center"
              >
                <FileText className="mx-auto text-blue-600 mb-2" size={32} />
                <p className="font-medium text-gray-900">View Invoices</p>
              </Link>

              <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all">
                <CreditCard className="mx-auto text-green-600 mb-2" size={32} />
                <p className="font-medium text-gray-900">Pay Now</p>
              </button>

              <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all">
                <Wrench className="mx-auto text-orange-600 mb-2" size={32} />
                <p className="font-medium text-gray-900">Request Service</p>
              </button>

              <Link
                to="/dashboard/analytics"
                className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-center"
              >
                <TrendingUp className="mx-auto text-purple-600 mb-2" size={32} />
                <p className="font-medium text-gray-900">Analytics</p>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">My Printers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {myPrinters.map((printer) => (
              <Link
                key={printer.serial}
                to={`/customer/printer/${printer.serial}`}
                className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-3 h-3 rounded-full ${
                    printer.status === "healthy" ? "bg-green-500" : "bg-orange-500"
                  }`}></div>
                  {printer.status === "warning" && (
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                      Toner Low
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <p className="font-mono text-sm font-semibold text-gray-900">{printer.serial}</p>
                  <p className="text-sm text-gray-600 mt-1">{printer.location}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Toner Level</span>
                      <span className="font-medium text-gray-900">{printer.toner}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          printer.toner > 50 ? "bg-green-500" :
                          printer.toner > 20 ? "bg-orange-500" : "bg-red-500"
                        }`}
                        style={{ width: `${printer.toner}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Total Pages</span>
                    <span className="font-medium text-gray-900">{printer.pages.toLocaleString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
