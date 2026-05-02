import { useState } from "react";
import { Link } from "react-router";
import { QrCode, Camera, Send, MapPin, CheckCircle, LogOut } from "lucide-react";

export default function TechnicianMobile() {
  const [meterReading, setMeterReading] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [serviceReport, setServiceReport] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMeterReading("");
      setSerialNumber("");
      setServiceReport("");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#1e3a8a] text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Technician Portal</h1>
            <p className="text-blue-200 mt-1">Field Service App</p>
          </div>
          <Link to="/" className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <LogOut size={20} />
          </Link>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Camera className="text-blue-600" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Quick Meter Reading</h2>
              <p className="text-sm text-gray-600">Submit meter reading on-site</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Serial Number</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  placeholder="HP2023-045"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100">
                  <QrCode className="text-blue-600" size={20} />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Meter Reading</label>
              <input
                type="number"
                value={meterReading}
                onChange={(e) => setMeterReading(e.target.value)}
                placeholder="Enter current reading"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location (Auto-detected)</label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <MapPin className="text-gray-600" size={18} />
                <span className="text-sm text-gray-700">Safaricom HQ, Nairobi</span>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <p className="font-semibold text-green-900">Reading Submitted!</p>
                <p className="text-sm text-green-700">Data synced successfully</p>
              </div>
            </div>
          ) : (
            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Submit Reading
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Service Report</h2>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Serial Number</label>
              <input
                type="text"
                placeholder="HP2023-045"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select issue type</option>
                <option>Toner Replacement</option>
                <option>Paper Jam</option>
                <option>General Maintenance</option>
                <option>Hardware Repair</option>
                <option>Software Update</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={serviceReport}
                onChange={(e) => setServiceReport(e.target.value)}
                placeholder="Describe the issue and actions taken..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Photos (Optional)</label>
              <button className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Camera className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-sm text-gray-600">Tap to take photo</p>
              </button>
            </div>
          </div>

          <button className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2">
            <Send size={20} />
            Submit Service Report
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">My Assigned Tickets</h3>
          <div className="space-y-3">
            {[
              { id: "T-002", client: "Kenya Airways", status: "In Progress", priority: "High" },
              { id: "T-007", client: "Safaricom Ltd", status: "Open", priority: "Medium" },
              { id: "T-012", client: "Equity Bank", status: "Open", priority: "Low" },
            ].map((ticket) => (
              <div key={ticket.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm font-semibold text-blue-600">{ticket.id}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    ticket.priority === "High" ? "bg-red-100 text-red-700" :
                    ticket.priority === "Medium" ? "bg-orange-100 text-orange-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {ticket.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-900 font-medium">{ticket.client}</p>
                <p className="text-xs text-gray-600 mt-1">{ticket.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 mt-6">
          <p>📶 Online - Data syncing enabled</p>
          <p className="mt-1">Insightcom Technician App v2.1</p>
        </div>
      </div>
    </div>
  );
}
