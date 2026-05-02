import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileText,
  Wrench,
  Smartphone,
  User,
  BarChart3,
  LogOut,
  Users,
  Settings
} from "lucide-react";

export default function RootLayout() {
  const location = useLocation();
  const isCustomerView = location.pathname.startsWith('/customer');
  const isTechView = location.pathname.startsWith('/technician');

  const adminNavItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/dashboard/inventory", label: "Inventory", icon: Package },
    { path: "/dashboard/store", label: "Store", icon: ShoppingCart },
    { path: "/dashboard/meter-billing", label: "Meter Billing", icon: FileText },
    { path: "/dashboard/amc-service", label: "Service & AMC", icon: Wrench },
    { path: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/dashboard/users", label: "User Management", icon: Users },
    { path: "/dashboard/profile", label: "Profile", icon: User },
    { path: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  if (isTechView) {
    return <Outlet />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-[#1e3a8a] text-white flex flex-col">
        <div className="p-6 border-b border-blue-700">
          <h1 className="text-xl font-semibold">Insightcom ERP</h1>
          <p className="text-sm text-blue-200 mt-1">Print Management</p>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {adminNavItems.map((item) => {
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
        <Outlet />
      </main>
    </div>
  );
}
