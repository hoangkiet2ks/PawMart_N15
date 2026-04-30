import { Link } from "react-router-dom";
import { Package, Users, ShoppingBag, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Products", value: "0", icon: Package, color: "bg-blue-500" },
    { label: "Total Users", value: "0", icon: Users, color: "bg-green-500" },
    { label: "Total Orders", value: "0", icon: ShoppingBag, color: "bg-purple-500" },
    { label: "Revenue", value: "0₫", icon: BarChart3, color: "bg-amber-500" },
  ];

  const quickLinks = [
    { to: "/admin/products", label: "Manage Products", icon: Package },
    { to: "/admin/users", label: "Manage Users", icon: Users },
    { to: "/admin/orders", label: "Manage Orders", icon: ShoppingBag },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <div className={`rounded-xl ${stat.color} p-3 text-white`}>
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Quick Actions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-amber-400 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-amber-500"
            >
              <div className="rounded-xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                <link.icon size={24} />
              </div>
              <span className="font-medium text-gray-900 dark:text-white">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
