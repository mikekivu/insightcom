import { useParams, Link } from "react-router";
import { ArrowLeft, ShoppingCart, CheckCircle, Truck, Shield } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <Link to="/dashboard/store" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft size={20} />
        Back to Store
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white rounded-xl p-8 border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&h=500&fit=crop"
            alt="HP LaserJet Pro M404dn"
            className="w-full h-auto rounded-lg"
          />
        </div>

        <div>
          <div className="bg-white rounded-xl p-8 border border-gray-100 mb-6">
            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Printer</span>
            <h1 className="text-3xl font-semibold text-gray-900 mt-4 mb-3">HP LaserJet Pro M404dn</h1>
            <p className="text-gray-600 mb-6">
              Fast, reliable monochrome laser printer perfect for small to medium businesses.
              Print up to 40 pages per minute with professional quality.
            </p>

            <div className="mb-6">
              <p className="text-4xl font-semibold text-gray-900">KSh 45,000</p>
              <p className="text-sm text-green-600 mt-1 flex items-center gap-2">
                <CheckCircle size={16} />
                In Stock - Ready to Ship
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="font-semibold text-gray-900">Key Features:</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Print speed up to 40 ppm
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Automatic two-sided printing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  350-sheet input capacity
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  Built-in Ethernet networking
                </li>
              </ul>
            </div>

            <Link
              to="/dashboard/checkout"
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-100">
              <Truck className="text-blue-600 mb-2" size={24} />
              <h4 className="font-semibold text-gray-900 text-sm mb-1">Free Delivery</h4>
              <p className="text-xs text-gray-600">Within Nairobi CBD</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-100">
              <Shield className="text-green-600 mb-2" size={24} />
              <h4 className="font-semibold text-gray-900 text-sm mb-1">1 Year Warranty</h4>
              <p className="text-xs text-gray-600">Manufacturer warranty</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
