import React from 'react';
import { Link } from 'react-router';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Star,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Package,
  AlertTriangle
} from 'lucide-react';
import SellerDashboardNav from './SellerDashboardNav';

export default function SellerDashboard() {
  // Mock stats
  const stats = [
    {
      label: 'Revenue (This Month)',
      value: '$2,847',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'emerald'
    },
    {
      label: 'Active Orders',
      value: '3',
      change: '2 due soon',
      trend: 'neutral',
      icon: ShoppingCart,
      color: 'indigo'
    },
    {
      label: 'Total Orders',
      value: '47',
      change: '+5 this week',
      trend: 'up',
      icon: Package,
      color: 'slate'
    },
    {
      label: 'Average Rating',
      value: '5.0',
      change: '100% positive',
      trend: 'up',
      icon: Star,
      color: 'amber'
    }
  ];

  const recentOrders = [
    {
      id: '1',
      buyer: 'John Smith',
      gig: 'React Native App Development',
      dueDate: '2 days',
      status: 'In Progress',
      amount: 450
    },
    {
      id: '2',
      buyer: 'Sarah Johnson',
      gig: 'Web Scraping Script',
      dueDate: '5 days',
      status: 'In Progress',
      amount: 120
    },
    {
      id: '3',
      buyer: 'Mike Wilson',
      gig: 'Flutter UI Design',
      dueDate: '1 week',
      status: 'Requirements Review',
      amount: 280
    }
  ];

  const performanceMetrics = [
    { label: 'Response Time', value: '< 1 hour', status: 'excellent' },
    { label: 'Delivery Rate', value: '98%', status: 'excellent' },
    { label: 'Order Completion', value: '95%', status: 'good' },
    { label: 'Client Satisfaction', value: '5.0/5.0', status: 'excellent' }
  ];

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <SellerDashboardNav />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 mt-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-600">Welcome back, Shehroz! Here's your performance overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                {stat.trend === 'up' && (
                  <div className="flex items-center space-x-1 text-emerald-600">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="text-xs font-semibold">{stat.change}</span>
                  </div>
                )}
              </div>
              <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-600">{stat.label}</p>
              {stat.trend === 'neutral' && (
                <p className="text-xs text-slate-500 mt-2">{stat.change}</p>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-900">Recent Orders</h2>
              <Link
                to="/seller-dashboard/orders"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
              >
                <span>View All</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                        <span className="text-slate-600 font-medium text-sm">
                          {order.buyer.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 text-sm">{order.buyer}</h3>
                        <p className="text-xs text-slate-600">{order.gig}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 ml-13">
                      <div className="flex items-center space-x-1 text-xs text-slate-600">
                        <Clock className="w-3 h-3" />
                        <span>Due in {order.dueDate}</span>
                      </div>
                      <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900">${order.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Performance</h2>
            
            <div className="space-y-4">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">{metric.label}</span>
                    {metric.status === 'excellent' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                  <p className="text-lg font-semibold text-slate-900">{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <Link
                to="/seller-dashboard/analytics"
                className="w-full px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <TrendingUp className="w-4 h-4" />
                <span>View Analytics</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/seller-dashboard/gigs"
            className="bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <Package className="w-8 h-8 text-indigo-600 mb-4" />
            <h3 className="font-semibold text-slate-900 mb-2">Manage Gigs</h3>
            <p className="text-sm text-slate-600">Create and edit your service offerings</p>
          </Link>

          <Link
            to="/seller-dashboard/earnings"
            className="bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <DollarSign className="w-8 h-8 text-emerald-600 mb-4" />
            <h3 className="font-semibold text-slate-900 mb-2">View Earnings</h3>
            <p className="text-sm text-slate-600">Track your revenue and payouts</p>
          </Link>

          <Link
            to="/seller-dashboard/profile"
            className="bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-md transition-all"
          >
            <Star className="w-8 h-8 text-amber-500 mb-4" />
            <h3 className="font-semibold text-slate-900 mb-2">Edit Profile</h3>
            <p className="text-sm text-slate-600">Update your seller profile and portfolio</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
