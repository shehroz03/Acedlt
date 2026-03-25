import React, { useState } from 'react';
import { Search, Filter, Download, Plus, Clock, AlertCircle } from 'lucide-react';
import SellerDashboardNav from './SellerDashboardNav';

type OrderTab = 'PRIORITY' | 'ACTIVE' | 'LATE' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'STARRED';

interface Order {
  id: string;
  buyer: string;
  gig: string;
  dueOn: string;
  total: number;
  note: string;
  status: string;
}

export default function ManageOrders() {
  const [activeTab, setActiveTab] = useState<OrderTab>('PRIORITY');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock orders data - empty for now to show empty state
  const orders: Order[] = [];

  const tabs: OrderTab[] = ['PRIORITY', 'ACTIVE', 'LATE', 'DELIVERED', 'COMPLETED', 'CANCELLED', 'STARRED'];

  const getTabCount = (tab: OrderTab) => {
    // Mock counts
    const counts = {
      PRIORITY: 0,
      ACTIVE: 3,
      LATE: 0,
      DELIVERED: 5,
      COMPLETED: 47,
      CANCELLED: 2,
      STARRED: 8
    };
    return counts[tab];
  };

  const getEmptyStateMessage = (tab: OrderTab) => {
    const messages = {
      PRIORITY: 'No priority orders to show',
      ACTIVE: 'No active orders at the moment',
      LATE: 'Great! You have no late orders',
      DELIVERED: 'No delivered orders waiting for review',
      COMPLETED: 'No completed orders yet',
      CANCELLED: 'No cancelled orders',
      STARRED: 'No starred orders'
    };
    return messages[tab];
  };

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <SellerDashboardNav />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 mt-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">Manage Orders</h1>
          <p className="text-slate-600">Track and manage all your client orders in one place</p>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm mb-6">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-6 py-4 text-sm font-medium transition-all relative ${
                  activeTab === tab
                    ? 'text-slate-900 bg-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span>{tab}</span>
                  {getTabCount(tab) > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      activeTab === tab
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {getTabCount(tab)}
                    </span>
                  )}
                </div>
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-t"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders by buyer name or gig title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center space-x-3">
              <button className="px-4 py-3 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors flex items-center space-x-2">
                <Filter className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-medium text-slate-700">Filters</span>
              </button>
              <button className="px-4 py-3 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-medium text-slate-700">Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          {orders.length === 0 ? (
            // Empty State
            <div className="py-16 px-6 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {activeTab === 'LATE' ? (
                  <Clock className="w-8 h-8 text-slate-400" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-slate-400" />
                )}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {getEmptyStateMessage(activeTab)}
              </h3>
              <p className="text-slate-600 mb-6 max-w-md mx-auto">
                {activeTab === 'ACTIVE' 
                  ? 'When you receive new orders, they will appear here. Make sure your gigs are published and optimized!' 
                  : 'Orders that match this status will be displayed here.'}
              </p>
              {activeTab === 'ACTIVE' && (
                <button className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors inline-flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Create New Gig</span>
                </button>
              )}
            </div>
          ) : (
            // Orders Table (when data exists)
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Buyer
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Gig
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Due On
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Note
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                            <span className="text-slate-600 font-medium text-sm">
                              {order.buyer.charAt(0)}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-slate-900">{order.buyer}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-700">{order.gig}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-slate-700">{order.dueOn}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-slate-900">${order.total}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600">{order.note}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
