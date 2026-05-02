import {
  Printer,
  DollarSign,
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Jan", retail: 245000, lease: 180000, amc: 95000 },
  { month: "Feb", retail: 280000, lease: 185000, amc: 98000 },
  { month: "Mar", retail: 310000, lease: 190000, amc: 102000 },
  { month: "Apr", retail: 295000, lease: 195000, amc: 105000 },
];

const recentActivity = [
  { id: 1, type: "sale", description: "HP LaserJet Pro sold to Acme Corp", time: "10 mins ago" },
  { id: 2, type: "service", description: "Toner replacement at Safaricom HQ", time: "1 hour ago" },
  { id: 3, type: "meter", description: "Meter reading submitted - SN: HP2023-45", time: "2 hours ago" },
  { id: 4, type: "lease", description: "New lease contract signed - Delta Ltd", time: "3 hours ago" },
];

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">Real-time insights into your print management operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <span className="text-sm text-green-600 font-medium">+12%</span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Active Printers</h3>
          <p className="text-3xl font-semibold text-gray-900">127</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-50 rounded-lg">
              <AlertCircle className="text-orange-600" size={24} />
            </div>
            <span className="text-sm text-orange-600 font-medium">8 alerts</span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Needs Service</h3>
          <p className="text-3xl font-semibold text-gray-900">8</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <DollarSign className="text-blue-600" size={24} />
            </div>
            <span className="text-sm text-blue-600 font-medium">+8.5%</span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Monthly Revenue</h3>
          <p className="text-3xl font-semibold text-gray-900">KSh 595K</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Package className="text-purple-600" size={24} />
            </div>
            <span className="text-sm text-purple-600 font-medium">Low stock</span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Toner Stock</h3>
          <p className="text-3xl font-semibold text-gray-900">45</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Streams</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar key="retail-bar" dataKey="retail" fill="#3b82f6" name="Retail Sales" />
              <Bar key="lease-bar" dataKey="lease" fill="#10b981" name="Lease (MPS)" />
              <Bar key="amc-bar" dataKey="amc" fill="#f59e0b" name="AMC Contracts" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fleet Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Active & Healthy</span>
              </div>
              <span className="text-2xl font-semibold text-gray-900">127</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Needs Service</span>
              </div>
              <span className="text-2xl font-semibold text-gray-900">8</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Offline</span>
              </div>
              <span className="text-2xl font-semibold text-gray-900">3</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'sale' ? 'bg-blue-50' :
                  activity.type === 'service' ? 'bg-orange-50' :
                  activity.type === 'meter' ? 'bg-green-50' :
                  'bg-purple-50'
                }`}>
                  {activity.type === 'sale' && <DollarSign className="text-blue-600" size={18} />}
                  {activity.type === 'service' && <AlertCircle className="text-orange-600" size={18} />}
                  {activity.type === 'meter' && <TrendingUp className="text-green-600" size={18} />}
                  {activity.type === 'lease' && <Printer className="text-purple-600" size={18} />}
                </div>
                <div>
                  <p className="text-gray-900 font-medium">{activity.description}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
