import { useParams, Link } from "react-router";
import { ArrowLeft, MapPin, TrendingUp, Calendar, Package, QrCode, LogOut } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const usageData = [
  { month: "Nov", pages: 4200 },
  { month: "Dec", pages: 5100 },
  { month: "Jan", pages: 4800 },
  { month: "Feb", pages: 5500 },
  { month: "Mar", pages: 6200 },
  { month: "Apr", pages: 5900 },
];

const serviceHistory = [
  { date: "2026-04-15", type: "Toner Replacement", status: "Completed" },
  { date: "2026-03-10", type: "Preventative Maintenance", status: "Completed" },
  { date: "2026-01-22", type: "Paper Jam Fix", status: "Completed" },
];

export default function CustomerPrinterDetail() {
  const { serialNumber } = useParams();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white p-8">
        <div className="flex items-center justify-between mb-4">
          <Link to="/customer-portal" className="inline-flex items-center gap-2 text-blue-100 hover:text-white">
            <ArrowLeft size={20} />
            Back to Dashboard
          </Link>
          <Link to="/" className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur">
            <LogOut size={20} />
            <span>Sign Out</span>
          </Link>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <div className="p-4 bg-white/10 rounded-xl backdrop-blur">
            <QrCode className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-semibold">{serialNumber}</h1>
            <p className="text-blue-100 mt-1">HP LaserJet Pro M404</p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <MapPin className="text-blue-600" size={20} />
              </div>
              <h3 className="font-semibold text-gray-900">Location</h3>
            </div>
            <p className="text-gray-900">3rd Floor - Accounts</p>
            <p className="text-sm text-gray-600 mt-1">Safaricom HQ</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-50 rounded-lg">
                <TrendingUp className="text-green-600" size={20} />
              </div>
              <h3 className="font-semibold text-gray-900">Health Status</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <p className="text-gray-900 font-medium">Healthy</p>
            </div>
            <p className="text-sm text-gray-600 mt-1">Last checked: 2 hours ago</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-50 rounded-lg">
                <Package className="text-purple-600" size={20} />
              </div>
              <h3 className="font-semibold text-gray-900">Toner Level</h3>
            </div>
            <div className="mb-2">
              <p className="text-2xl font-semibold text-gray-900">75%</p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="h-2 rounded-full bg-green-500" style={{ width: "75%" }}></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage History</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Line key="pages-line" type="monotone" dataKey="pages" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">Average monthly usage: <span className="font-semibold text-gray-900">5,283 pages</span></p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Calendar className="text-orange-600" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Service History</h3>
            </div>

            <div className="space-y-4">
              {serviceHistory.map((service, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    {index < serviceHistory.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gray-200 my-1"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{service.type}</h4>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          {service.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{service.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 px-4 py-3 border-2 border-orange-200 text-orange-700 rounded-lg font-medium hover:bg-orange-50 transition-colors">
              Request Service
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Printer Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Model</p>
              <p className="font-semibold text-gray-900">HP LaserJet Pro M404</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Pages Printed</p>
              <p className="font-semibold text-gray-900">31,700</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Installed Date</p>
              <p className="font-semibold text-gray-900">Dec 5, 2025</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Warranty Status</p>
              <p className="font-semibold text-green-600">Active until Dec 31, 2026</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-xl">
          <h4 className="font-semibold text-blue-900 mb-2">🔔 Predictive Alert</h4>
          <p className="text-sm text-blue-800">
            Based on current usage patterns, toner replacement will be needed in approximately 3 weeks.
            Replacement has been scheduled for May 20, 2026.
          </p>
        </div>
      </div>
    </div>
  );
}
