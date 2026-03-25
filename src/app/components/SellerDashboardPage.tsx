import React, { useState, useEffect } from 'react';
import {
  Search,
  GraduationCap,
  Bell,
  Mail,
  HelpCircle,
  ChevronDown,
  LogOut,
  Settings,
  CreditCard,
  UserCircle2,
  Menu,
  LayoutDashboard,
  DollarSign,
  Clock,
  Star,
  TrendingUp,
  Plus,
  Download,
  Edit,
  MessageCircle,
  Eye,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

// Mock Data
const MOCK_STATS = {
  totalEarnings: 4850,
  activeOrders: 3,
  responseRate: 98,
  rating: 4.9,
  completedOrders: 42,
  thisMonthEarnings: 1250
};

const MOCK_ACTIVE_ORDERS = [
  {
    id: '1',
    studentName: 'Emily Johnson',
    studentAvatar: 'EJ',
    assignmentTitle: 'Data Science Thesis - Python Implementation',
    deadline: new Date('2026-03-28T23:59:59'),
    price: 300,
    status: 'in-progress',
    progress: 60
  },
  {
    id: '2',
    studentName: 'Michael Torres',
    studentAvatar: 'MT',
    assignmentTitle: 'React Component Library Development',
    deadline: new Date('2026-03-26T18:00:00'),
    price: 150,
    status: 'in-progress',
    progress: 30
  },
  {
    id: '3',
    studentName: 'Sarah Williams',
    studentAvatar: 'SW',
    assignmentTitle: 'Statistical Analysis using SPSS',
    deadline: new Date('2026-03-30T12:00:00'),
    price: 200,
    status: 'pending-review',
    progress: 100
  }
];

// User Profile Dropdown Component
function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
      >
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
          SS
        </div>
        <ChevronDown className="w-4 h-4 text-slate-600" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />

          <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 z-40 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200">
              <p className="font-semibold text-slate-900">Shehroz Shafiq</p>
              <p className="text-sm text-slate-500">shehroz@example.com</p>
              <span className="inline-block mt-2 px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">
                Mentor Account
              </span>
            </div>

            <div className="px-4 py-3 border-b border-slate-200">
              <button className="w-full px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium text-sm">
                Switch to Buying
              </button>
            </div>

            <div className="py-2">
              <a
                href="#"
                className="flex items-center px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <UserCircle2 className="w-5 h-5 mr-3 text-slate-500" />
                Profile
              </a>
              <a
                href="#"
                className="flex items-center px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Settings className="w-5 h-5 mr-3 text-slate-500" />
                Account Settings
              </a>
              <a
                href="#"
                className="flex items-center px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <CreditCard className="w-5 h-5 mr-3 text-slate-500" />
                Billing & Payments
              </a>
            </div>

            <div className="border-t border-slate-200 px-4 py-3">
              <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                <span>English</span>
                <span>$ USD</span>
              </div>
              <button className="flex items-center text-slate-700 hover:text-red-600 transition-colors text-sm font-medium">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Navbar Component
function SellerNavbar() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/95 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-6 flex-1">
            <button className="flex items-center space-x-2 flex-shrink-0 hover:opacity-80 transition-opacity">
              <GraduationCap className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold text-slate-900">AcedIt</span>
            </button>

            <div className="hidden md:flex items-center space-x-6">
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-700 transition-colors font-semibold flex items-center space-x-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                My Gigs
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                Orders
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">
                Earnings
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Mail className="w-5 h-5" />
            </button>

            <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>

            <div className="hidden md:block w-px h-6 bg-slate-200"></div>

            <UserProfileDropdown />
          </div>
        </div>
      </div>
    </nav>
  );
}

// Stats Card Component
interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend?: string;
  iconBgColor: string;
  iconColor: string;
}

function StatsCard({ icon, label, value, trend, iconBgColor, iconColor }: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center`}>
          <div className={iconColor}>{icon}</div>
        </div>
        {trend && (
          <span className="flex items-center text-sm text-emerald-600 font-medium">
            <TrendingUp className="w-4 h-4 mr-1" />
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-sm text-slate-600 mb-1">{label}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

// Countdown Timer Component
function CountdownTimer({ deadline }: { deadline: Date }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = deadline.getTime() - now;

      if (distance < 0) {
        setTimeLeft('Overdue');
        clearInterval(timer);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${minutes}m`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  const isUrgent = deadline.getTime() - new Date().getTime() < 24 * 60 * 60 * 1000;

  return (
    <div className={`flex items-center space-x-1 ${isUrgent ? 'text-red-600' : 'text-slate-600'}`}>
      <Clock className="w-4 h-4" />
      <span className="text-sm font-medium">{timeLeft}</span>
    </div>
  );
}

// Active Orders Table Component
function ActiveOrdersTable() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200">
        <h2 className="text-xl font-bold text-slate-900">Active Orders</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">
                Student
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">
                Assignment
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">
                Deadline
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">
                Price
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {MOCK_ACTIVE_ORDERS.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold flex-shrink-0">
                      {order.studentAvatar}
                    </div>
                    <span className="font-medium text-slate-900">{order.studentName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-slate-900 font-medium max-w-xs truncate">
                    {order.assignmentTitle}
                  </p>
                  <div className="mt-1">
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div
                        className="bg-indigo-600 h-1.5 rounded-full"
                        style={{ width: `${order.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-500 mt-1">{order.progress}% complete</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <p className="text-sm text-slate-600">
                      {order.deadline.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                    <CountdownTimer deadline={order.deadline} />
                  </div>
                </td>
                <td className="px-6 py-4">
                  {order.status === 'in-progress' ? (
                    <span className="inline-flex items-center px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-1.5"></div>
                      In Progress
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                      <AlertCircle className="w-3 h-3 mr-1.5" />
                      Review
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="text-lg font-bold text-slate-900">${order.price}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    <button className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Quick Actions Sidebar Component
function QuickActionsSidebar() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors">
            <Plus className="w-5 h-5" />
            <span>Create New Gig</span>
          </button>

          <button className="w-full flex items-center justify-center space-x-2 border-2 border-slate-200 hover:border-indigo-600 text-slate-700 hover:text-indigo-600 py-3 rounded-lg font-semibold transition-colors">
            <Download className="w-5 h-5" />
            <span>Withdraw Funds</span>
          </button>

          <button className="w-full flex items-center justify-center space-x-2 border-2 border-slate-200 hover:border-slate-300 text-slate-700 py-3 rounded-lg font-semibold transition-colors">
            <Edit className="w-5 h-5" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Earnings Summary */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 text-white">
        <h3 className="font-bold mb-2">This Month</h3>
        <p className="text-3xl font-bold mb-4">${MOCK_STATS.thisMonthEarnings}</p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-indigo-200">Completed Orders</span>
            <span className="font-semibold">{MOCK_STATS.completedOrders}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-indigo-200">Avg. Order Value</span>
            <span className="font-semibold">
              ${Math.round(MOCK_STATS.totalEarnings / MOCK_STATS.completedOrders)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Seller Dashboard Component
export default function SellerDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SellerNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Welcome back, Shehroz! 👋
          </h1>
          <p className="text-slate-600">Here's what's happening with your mentorship today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={<DollarSign className="w-6 h-6" />}
            label="Total Earnings"
            value={`$${MOCK_STATS.totalEarnings}`}
            trend="+12%"
            iconBgColor="bg-emerald-100"
            iconColor="text-emerald-600"
          />
          <StatsCard
            icon={<Clock className="w-6 h-6" />}
            label="Active Orders"
            value={MOCK_STATS.activeOrders}
            iconBgColor="bg-blue-100"
            iconColor="text-blue-600"
          />
          <StatsCard
            icon={<CheckCircle2 className="w-6 h-6" />}
            label="Response Rate"
            value={`${MOCK_STATS.responseRate}%`}
            iconBgColor="bg-indigo-100"
            iconColor="text-indigo-600"
          />
          <StatsCard
            icon={<Star className="w-6 h-6" />}
            label="Rating"
            value={MOCK_STATS.rating}
            iconBgColor="bg-yellow-100"
            iconColor="text-yellow-600"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Orders - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ActiveOrdersTable />
          </div>

          {/* Quick Actions Sidebar - Takes 1 column */}
          <div className="lg:col-span-1">
            <QuickActionsSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
