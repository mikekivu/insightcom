import { Link } from "react-router";
import { ShoppingCart, Search } from "lucide-react";

const products = [
  {
    id: "1",
    name: "HP LaserJet Pro M404dn",
    price: 45000,
    category: "Printer",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=300&fit=crop",
    description: "Fast, reliable monochrome laser printer",
    inStock: true,
  },
  {
    id: "2",
    name: "Epson EcoTank L3250",
    price: 32000,
    category: "Printer",
    image: "https://images.unsplash.com/photo-1585838693717-f8f74a7a0494?w=400&h=300&fit=crop",
    description: "All-in-one ink tank printer",
    inStock: true,
  },
  {
    id: "3",
    name: "HP 305A Black Toner",
    price: 8500,
    category: "Toner",
    image: "https://images.unsplash.com/photo-1563906267088-b029e7101114?w=400&h=300&fit=crop",
    description: "Original HP toner cartridge",
    inStock: true,
  },
  {
    id: "4",
    name: "Canon ImageCLASS MF445dw",
    price: 52000,
    category: "Printer",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=300&fit=crop",
    description: "Multifunction wireless printer",
    inStock: true,
  },
  {
    id: "5",
    name: "Epson 664 Black Ink Bottle",
    price: 1200,
    category: "Ink",
    image: "https://images.unsplash.com/photo-1563906267088-b029e7101114?w=400&h=300&fit=crop",
    description: "High-capacity ink bottle",
    inStock: true,
  },
  {
    id: "6",
    name: "HP Color LaserJet Pro M454dw",
    price: 68000,
    category: "Printer",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=300&fit=crop",
    description: "Professional color laser printer",
    inStock: false,
  },
];

export default function EcommerceStore() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Insightcom Store</h1>
        <p className="text-gray-600 mt-1">Premium printing solutions for your business</p>
      </div>

      <div className="mb-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for printers, toners, and accessories..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/dashboard/product/${product.id}`}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="aspect-video bg-gray-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <div className="mb-2">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {product.category}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{product.description}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold text-gray-900">KSh {product.price.toLocaleString()}</p>
                  {!product.inStock && (
                    <p className="text-sm text-red-600 mt-1">Out of Stock</p>
                  )}
                </div>
                <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  product.inStock
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}>
                  <ShoppingCart size={18} />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
