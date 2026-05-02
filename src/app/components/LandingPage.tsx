import { Link } from "react-router";
import { Printer, Shield, Users, TrendingUp, CheckCircle, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#1e3a8a] rounded-lg">
                <Printer className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Insightcom ERP</h1>
                <p className="text-xs text-gray-600">Print Management Solutions</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/signin"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-6 py-2 bg-[#1e3a8a] text-white rounded-lg font-medium hover:bg-[#1e40af] transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Hybrid Print Management & Billing ERP
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Streamline your print operations with our comprehensive solution for retail, leasing, and maintenance contracts. Built for the Kenyan market with M-Pesa integration.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-white text-[#1e3a8a] rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Start Free Trial
                </Link>
                <Link
                  to="/signin"
                  className="px-8 py-4 bg-white/10 backdrop-blur text-white rounded-lg font-semibold hover:bg-white/20 transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-8 border border-white/20">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
                alt="Dashboard Preview"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Triple Revenue Model</h2>
            <p className="text-xl text-gray-600">One platform for all your print management needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <div className="p-4 bg-blue-50 rounded-lg w-fit mb-6">
                <Shield className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Retail Sales</h3>
              <p className="text-gray-600 mb-4">
                E-commerce platform for printers, toners, and accessories with M-Pesa checkout
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Product catalog management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  M-Pesa payment integration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Order tracking
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <div className="p-4 bg-green-50 rounded-lg w-fit mb-6">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Lease (MPS)</h3>
              <p className="text-gray-600 mb-4">
                Usage-based billing with automated meter reading and invoice generation
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Meter reading tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Automated billing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Usage analytics
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <div className="p-4 bg-orange-50 rounded-lg w-fit mb-6">
                <Users className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AMC Contracts</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive maintenance contract management with service ticketing
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Service ticket management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Preventative maintenance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  Contract tracking
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Leading Organizations</h2>
            <p className="text-xl text-gray-600">Join companies across Kenya managing their print operations with Insightcom</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["Safaricom Ltd", "Equity Bank", "Kenya Airways", "Nation Media"].map((company) => (
              <div key={company} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex items-center justify-center">
                <p className="font-semibold text-gray-700">{company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] rounded-2xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Print Management?</h2>
            <p className="text-xl text-blue-100 mb-8">Start your free 30-day trial today. No credit card required.</p>
            <Link
              to="/signup"
              className="inline-block px-8 py-4 bg-white text-[#1e3a8a] rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Printer className="text-white" size={20} />
                </div>
                <h3 className="text-lg font-semibold">Insightcom ERP</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Leading print management solutions provider in Kenya
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Retail Sales</li>
                <li>Lease Management</li>
                <li>AMC Contracts</li>
                <li>Analytics</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Contact</li>
                <li>Support</li>
                <li>Careers</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Insightcom.co.ke</li>
                <li>0722200254</li>
                <li>0722200666</li>
                <li>Nairobi, Kenya</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 Insightcom. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
