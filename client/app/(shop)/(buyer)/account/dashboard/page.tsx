import Link from "next/link";
import { FiShoppingBag, FiHeart, FiTruck, FiArrowRight } from "react-icons/fi";

export default function BuyerDashboardPage() {
  const stats = [
    { label: "Total Orders", value: "12", icon: FiShoppingBag },
    { label: "In Transit", value: "2", icon: FiTruck },
    { label: "Wishlist Items", value: "5", icon: FiHeart },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Buyer Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">
            Track your active orders, saved items, and delivery addresses.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors self-start"
        >
          <span>Continue Shopping</span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="p-5 bg-white rounded-xl border border-gray-200 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-900">Recent Orders</h2>
        <p className="mt-2 text-sm text-gray-500">
          Your recent purchases and tracking updates will appear here.
        </p>
      </div>
    </div>
  );
}
