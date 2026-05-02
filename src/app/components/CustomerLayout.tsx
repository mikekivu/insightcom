import { Outlet, Link, useLocation } from "react-router";
import { LayoutDashboard, Printer as PrinterIcon, FileText, Settings, User, LogOut } from "lucide-react";

export default function CustomerLayout() {
  const location = useLocation();

  const customerNavItems = [
    { path: "/customer-portal", label: "Dashboard", icon: LayoutDashboard },
    { path: "/customer-portal/printers", label: "My Printers", icon: PrinterIcon },
    { path: "/customer-portal/invoices", label: "Invoices", icon: FileText },
    { path: "/customer-portal/profile", label: "Profile", icon: User },
    { path: "/customer-portal/settings", label: "Settings", icon: Settings },
  ];

  const isIndexRoute = location.pathname === "/customer-portal";

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-[#1e3a8a] text-white flex flex-col">
        <div className="p-6 border-b border-blue-700">
          <h1 className="text-xl font-semibold">Customer Portal</h1>
          <p className="text-sm text-blue-200 mt-1">Safaricom Ltd</p>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {customerNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  isActive
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-blue-700 space-y-4">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-800 transition-colors w-full">
            <LogOut size={20} />
            <span>Sign Out</span>
          </Link>
          <div className="text-sm text-blue-200">
            <p>Insightcom.co.ke</p>
            <p>0722200254 / 0722200666</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {isIndexRoute ? (
          <CustomerDashboardContent />
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}

function CustomerDashboardContent() {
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

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Welcome, Safaricom Ltd</h1>
        <p className="text-gray-600 mt-1">Your Print Management Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <PrinterIcon className="text-green-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Fleet Health</h3>
          <p className="text-3xl font-semibold text-gray-900">95%</p>
          <p className="text-sm text-green-600 mt-1">All systems operational</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <PrinterIcon className="text-blue-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Active Printers</h3>
          <p className="text-3xl font-semibold text-gray-900">12</p>
          <p className="text-sm text-gray-600 mt-1">Across 3 locations</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-lg">
              <FileText className="text-purple-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">This Month</h3>
          <p className="text-3xl font-semibold text-gray-900">18.9K</p>
          <p className="text-sm text-gray-600 mt-1">Pages printed</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-50 rounded-lg">
              <FileText className="text-red-600" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Outstanding Balance</h3>
          <p className="text-3xl font-semibold text-gray-900">KSh 0</p>
          <p className="text-sm text-green-600 mt-1">All paid</p>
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
  );
}
