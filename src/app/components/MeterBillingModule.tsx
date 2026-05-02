import { useState } from "react";
import { Calculator, AlertCircle, CheckCircle } from "lucide-react";

export default function MeterBillingModule() {
  const [currentReading, setCurrentReading] = useState("");
  const [previousReading] = useState("31500");
  const [baseRent] = useState(12000);
  const [costPerPage] = useState(1.5);
  const [error, setError] = useState("");

  const calculate = () => {
    const current = parseInt(currentReading);
    const previous = parseInt(previousReading);

    if (current < previous) {
      setError("Current reading cannot be less than previous reading");
      return null;
    }

    setError("");
    const pages = current - previous;
    const usageCost = pages * costPerPage;
    const total = baseRent + usageCost;

    return { pages, usageCost, total };
  };

  const result = currentReading ? calculate() : null;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Meter Billing (MPS)</h1>
        <p className="text-gray-600 mt-1">Manage lease contracts and usage-based billing</p>
      </div>

      <div className="max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Calculator className="text-blue-600" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Meter Reading Entry</h2>
              <p className="text-sm text-gray-600">Serial: HP2023-045 | Safaricom Ltd</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Previous Reading</label>
              <input
                type="text"
                value={previousReading}
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Reading *</label>
              <input
                type="number"
                value={currentReading}
                onChange={(e) => setCurrentReading(e.target.value)}
                placeholder="Enter current meter reading"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
              <AlertCircle className="text-red-600" size={20} />
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          )}

          {result && !error && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <CheckCircle size={20} />
                Calculation Summary
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Pages Printed</span>
                  <span className="font-semibold text-gray-900">{result.pages.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Base Rent</span>
                  <span className="font-semibold text-gray-900">KSh {baseRent.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Usage Cost ({result.pages} × KSh {costPerPage})</span>
                  <span className="font-semibold text-gray-900">KSh {result.usageCost.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-600 text-white rounded-lg">
                  <span className="font-semibold">Total Amount Due</span>
                  <span className="text-2xl font-semibold">KSh {result.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Submit Reading & Generate Invoice
            </button>
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Cancel
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Meter Readings</h3>
          <div className="space-y-3">
            {[
              { date: "2026-04-01", reading: 31500, pages: 5200, amount: 19800 },
              { date: "2026-03-01", reading: 26300, pages: 4800, amount: 19200 },
              { date: "2026-02-01", reading: 21500, pages: 5500, amount: 20250 },
            ].map((record, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{record.date}</p>
                  <p className="text-sm text-gray-600">Reading: {record.reading.toLocaleString()} | Pages: {record.pages.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">KSh {record.amount.toLocaleString()}</p>
                  <p className="text-sm text-green-600">Paid</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
