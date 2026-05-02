import { useParams, Link } from "react-router";
import { ArrowLeft, Printer, MapPin, Calendar, Wrench, Package, TrendingUp } from "lucide-react";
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
  { date: "2026-04-15", type: "Toner Replacement", technician: "John Mwangi", notes: "Replaced black toner cartridge" },
  { date: "2026-03-10", type: "Preventative Maintenance", technician: "Sarah Wanjiku", notes: "General cleaning and inspection" },
  { date: "2026-01-22", type: "Paper Jam Fix", technician: "John Mwangi", notes: "Cleared paper jam, cleaned rollers" },
  { date: "2025-12-05", type: "Installation", technician: "Peter Omondi", notes: "Initial setup at client location" },
];

export default function PrinterPassport() {
  const { serialNumber } = useParams();

  return (
    <div className="p-8">
      <Link to="/dashboard/inventory" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft size={20} />
        Back to Inventory
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-50 rounded-xl">
            <Printer className="text-blue-600" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">{serialNumber}</h1>
            <p className="text-gray-600 mt-1">HP LaserJet Pro M404</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <MapPin className="text-blue-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Location</h3>
          </div>
          <p className="text-gray-900">Safaricom Ltd</p>
          <p className="text-sm text-gray-600 mt-1">Nairobi Headquarters, 3rd Floor</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-50 rounded-lg">
              <Calendar className="text-green-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Warranty</h3>
          </div>
          <p className="text-gray-900">Active</p>
          <p className="text-sm text-gray-600 mt-1">Expires: Dec 31, 2026</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 rounded-lg">
              <TrendingUp className="text-purple-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Total Pages</h3>
          </div>
          <p className="text-2xl font-semibold text-gray-900">31,700</p>
          <p className="text-sm text-gray-600 mt-1">Average: 5,283/month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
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
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Parts Replaced</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Package className="text-gray-600" size={20} />
                <span className="text-gray-900">Black Toner Cartridge</span>
              </div>
              <span className="text-sm text-gray-600">Apr 15, 2026</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Package className="text-gray-600" size={20} />
                <span className="text-gray-900">Fuser Unit</span>
              </div>
              <span className="text-sm text-gray-600">Jan 22, 2026</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Package className="text-gray-600" size={20} />
                <span className="text-gray-900">Transfer Roller</span>
              </div>
              <span className="text-sm text-gray-600">Dec 5, 2025</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-orange-50 rounded-lg">
            <Wrench className="text-orange-600" size={24} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Service History Timeline</h3>
        </div>

        <div className="space-y-4">
          {serviceHistory.map((service, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                {index < serviceHistory.length - 1 && (
                  <div className="w-0.5 h-full bg-gray-200 flex-1 my-1"></div>
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{service.type}</h4>
                    <span className="text-sm text-gray-600">{service.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Technician: {service.technician}</p>
                  <p className="text-sm text-gray-700">{service.notes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
