import { useParams, Link } from "react-router";
import { ArrowLeft, Download, CheckCircle, CreditCard } from "lucide-react";

export default function InvoicePayment() {
  const { id } = useParams();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <Link to="/customer-portal" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft size={20} />
        Back to Customer Portal
      </Link>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-[#1e3a8a] text-white p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-semibold">Invoice</h1>
                <p className="text-blue-200 mt-1">INV-2026-04-001</p>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-sm">Issue Date</p>
                <p className="text-xl font-semibold">April 30, 2026</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">From:</h3>
                <p className="font-semibold text-gray-900">Insightcom.co.ke</p>
                <p className="text-sm text-gray-600">Print Management Solutions</p>
                <p className="text-sm text-gray-600">Nairobi, Kenya</p>
                <p className="text-sm text-gray-600">0722200254 / 0722200666</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">To:</h3>
                <p className="font-semibold text-gray-900">Safaricom Ltd</p>
                <p className="text-sm text-gray-600">Safaricom Headquarters</p>
                <p className="text-sm text-gray-600">Westlands, Nairobi</p>
                <p className="text-sm text-gray-600">Kenya</p>
              </div>
            </div>

            <div className="mb-8">
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Description</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Quantity</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Rate</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">Lease Base Rent - HP2023-045</p>
                        <p className="text-sm text-gray-600">HP LaserJet Pro M404</p>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-900">1</td>
                      <td className="px-6 py-4 text-right text-gray-900">KSh 12,000</td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-900">KSh 12,000</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">Usage Charges</p>
                        <p className="text-sm text-gray-600">5,200 pages × KSh 1.50</p>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-900">5,200</td>
                      <td className="px-6 py-4 text-right text-gray-900">KSh 1.50</td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-900">KSh 7,800</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">AMC - Service Contract</p>
                        <p className="text-sm text-gray-600">Monthly maintenance fee</p>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-900">1</td>
                      <td className="px-6 py-4 text-right text-gray-900">KSh 3,500</td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-900">KSh 3,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mb-8">
              <div className="flex justify-end">
                <div className="w-80 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900 font-medium">KSh 23,300</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Tax (0%)</span>
                    <span className="text-gray-900 font-medium">KSh 0</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
                    <span className="font-semibold text-gray-900 text-lg">Total Due</span>
                    <span className="text-3xl font-semibold text-gray-900">KSh 23,300</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-6 bg-green-50 border border-green-200 rounded-lg mb-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600" size={32} />
                <div>
                  <p className="font-semibold text-green-900">Payment Status</p>
                  <p className="text-sm text-green-700">Paid on May 1, 2026 via M-Pesa</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-green-700">Transaction ID</p>
                <p className="font-mono text-sm font-semibold text-green-900">RBK12X5YZ9</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                <Download size={20} />
                Download PDF
              </button>
              <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Print Invoice
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">M-Pesa Payments</h4>
              <p className="text-sm text-gray-600">
                To pay via M-Pesa, use our Paybill number: <span className="font-semibold text-gray-900">123456</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Account Number: <span className="font-mono font-semibold text-gray-900">INV-2026-04-001</span>
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Bank Transfer</h4>
              <p className="text-sm text-gray-600">Bank: Equity Bank Kenya</p>
              <p className="text-sm text-gray-600">Account: 0123456789</p>
              <p className="text-sm text-gray-600">Branch: Westlands</p>
            </div>

            <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <CreditCard className="text-blue-600" size={20} />
              <p className="text-sm text-blue-800">
                For instant payment, click the <span className="font-semibold">"Lipa na M-Pesa"</span> button and enter your phone number
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>For billing inquiries, contact us at 0722200254 or 0722200666</p>
          <p className="mt-1">Insightcom.co.ke - Print Management Solutions</p>
        </div>
      </div>
    </div>
  );
}
