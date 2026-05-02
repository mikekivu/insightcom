import { useState } from "react";
import { Link } from "react-router";
import { QrCode, Camera, Send, MapPin, CheckCircle, Wrench, ClipboardList, Settings, User, LogOut } from "lucide-react";
import { Outlet, useLocation } from "react-router";

export default function TechnicianDashboard() {
  const location = useLocation();
  const [meterReading, setMeterReading] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const techNavItems = [
    { path: "/technician", label: "Quick Actions", icon: Wrench },
    { path: "/technician/tickets", label: "My Tickets", icon: ClipboardList },
    { path: "/technician/profile", label: "Profile", icon: User },
    { path: "/technician/settings", label: "Settings", icon: Settings },
  ];

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMeterReading("");
      setSerialNumber("");
    }, 2000);
  };

  const isIndexRoute = location.pathname === "/technician";

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-[#1e3a8a] text-white flex flex-col">
        <div className="p-6 border-b border-blue-700">
          <h1 className="text-xl font-semibold">Technician Portal</h1>
          <p className="text-sm text-blue-200 mt-1">John Mwangi</p>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {techNavItems.map((item) => {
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
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-semibold text-gray-900">Quick Actions</h1>
              <p className="text-gray-600 mt-1">Field service tools</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                      placeholder="Describe the issue and actions taken..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Photos (Optional)</label>
                    <button className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Camera className="mx-auto text-gray-400 mb-2" size={32} />
                      <p className="text-sm text-gray-600">Click to upload photo</p>
                    </button>
                  </div>
                </div>

                <button className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2">
                  <Send size={20} />
                  Submit Service Report
                </button>
              </div>
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}
