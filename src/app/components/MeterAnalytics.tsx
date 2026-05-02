import { useState } from "react";
import { TrendingUp, Filter, Download } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const monthlyData = [
  { month: "Oct", total: 48200, safaricom: 18900, equity: 15200, kenya_airways: 14100 },
  { month: "Nov", total: 51300, safaricom: 19800, equity: 16200, kenya_airways: 15300 },
  { month: "Dec", total: 53700, safaricom: 20500, equity: 16800, kenya_airways: 16400 },
  { month: "Jan", total: 52100, safaricom: 19900, equity: 16500, kenya_airways: 15700 },
  { month: "Feb", total: 56800, safaricom: 21800, equity: 17600, kenya_airways: 17400 },
  { month: "Mar", total: 58900, safaricom: 22600, equity: 18100, kenya_airways: 18200 },
  { month: "Apr", total: 57200, safaricom: 21900, equity: 17700, kenya_airways: 17600 },
];

const printerComparison = [
  { serial: "HP2023-045", model: "HP LaserJet Pro M404", client: "Safaricom", pages: 21900, avgMonthly: 5475 },
  { serial: "CN2023-034", model: "Canon ImageCLASS MF445dw", client: "Equity Bank", pages: 17700, avgMonthly: 4425 },
  { serial: "EP2023-012", model: "Epson EcoTank L3250", client: "Kenya Airways", pages: 17600, avgMonthly: 4400 },
  { serial: "HP2023-089", model: "HP OfficeJet Pro 9015", client: "Safaricom", pages: 15800, avgMonthly: 3950 },
  { serial: "HP2023-102", model: "HP LaserJet Pro M404", client: "Nation Media", pages: 14200, avgMonthly: 3550 },
];

export default function MeterAnalytics() {
  const [selectedPrinter, setSelectedPrinter] = useState("all");

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Meter Reading Analytics</h1>
          <p className="text-gray-600 mt-1">Track usage patterns and trends across your fleet</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="p-3 bg-blue-50 rounded-lg w-fit mb-4">
            <TrendingUp className="text-blue-600" size={24} />
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Total Pages (April)</h3>
          <p className="text-3xl font-semibold text-gray-900">57,200</p>
          <p className="text-sm text-green-600 mt-1">↑ 2.8% from last month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="p-3 bg-green-50 rounded-lg w-fit mb-4">
            <TrendingUp className="text-green-600" size={24} />
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Daily Average</h3>
          <p className="text-3xl font-semibold text-gray-900">1,907</p>
          <p className="text-sm text-gray-600 mt-1">Pages per day</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="p-3 bg-purple-50 rounded-lg w-fit mb-4">
            <TrendingUp className="text-purple-600" size={24} />
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Top Performer</h3>
          <p className="text-xl font-semibold text-gray-900">Safaricom</p>
          <p className="text-sm text-gray-600 mt-1">21,900 pages</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="p-3 bg-orange-50 rounded-lg w-fit mb-4">
            <TrendingUp className="text-orange-600" size={24} />
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Fleet Utilization</h3>
          <p className="text-3xl font-semibold text-gray-900">89%</p>
          <p className="text-sm text-green-600 mt-1">Above target</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Usage Trends</h2>
          <div className="flex items-center gap-2">
            <Filter className="text-gray-400" size={20} />
            <select
              value={selectedPrinter}
              onChange={(e) => setSelectedPrinter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Clients</option>
              <option value="safaricom">Safaricom Ltd</option>
              <option value="equity">Equity Bank</option>
              <option value="kenya_airways">Kenya Airways</option>
            </select>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Legend />
            <Line key="total-line" type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} name="Total Pages" />
            <Line key="safaricom-line" type="monotone" dataKey="safaricom" stroke="#10b981" strokeWidth={2} name="Safaricom" />
            <Line key="equity-line" type="monotone" dataKey="equity" stroke="#f59e0b" strokeWidth={2} name="Equity Bank" />
            <Line key="kenya-airways-line" type="monotone" dataKey="kenya_airways" stroke="#8b5cf6" strokeWidth={2} name="Kenya Airways" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Monthly Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar key="total-bar" dataKey="total" fill="#3b82f6" name="Total Pages" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Printers (April 2026)</h2>
          <div className="space-y-3">
            {printerComparison.map((printer, index) => (
              <div key={printer.serial} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-mono text-sm font-semibold text-gray-900">{printer.serial}</p>
                      <p className="text-xs text-gray-600">{printer.client}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{printer.pages.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">pages</p>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                    <span>{printer.model}</span>
                    <span>Avg: {printer.avgMonthly}/mo</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full bg-blue-600"
                      style={{ width: `${(printer.pages / 22000) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
