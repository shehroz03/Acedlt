import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Clock, CheckCheck, Search, Package } from 'lucide-react';
import { Link } from 'react-router';

// Mock Seller Messages/Conversations (from buyers)
const SELLER_CONVERSATIONS = [
  {
    id: '1',
    clientName: 'Ahmed Hassan',
    clientAvatar: 'AH',
    clientCountry: 'Pakistan',
    lastMessage: 'Please review and, if everything looks good, feel free to mark the order as complete.',
    lastMessageTime: '8 min ago',
    isUnread: true,
    unreadCount: 2,
    orderTitle: 'Flutter Mobile App Development',
    orderStatus: 'in_progress',
    isOnline: true
  },
  {
    id: '2',
    clientName: 'Fatima Khan',
    clientAvatar: 'FK',
    clientCountry: 'Pakistan',
    lastMessage: 'Thank you so much! The app is working perfectly now.',
    lastMessageTime: '2 hours ago',
    isUnread: true,
    unreadCount: 1,
    orderTitle: 'MERN Stack Web Application',
    orderStatus: 'delivered',
    isOnline: false
  },
  {
    id: '3',
    clientName: 'Bilal Ahmed',
    clientAvatar: 'BA',
    clientCountry: 'Pakistan',
    lastMessage: 'Can you add the Firebase authentication as we discussed?',
    lastMessageTime: '5 hours ago',
    isUnread: false,
    unreadCount: 0,
    orderTitle: 'Flutter Mobile App',
    orderStatus: 'in_progress',
    isOnline: true
  },
  {
    id: '4',
    clientName: 'Sara Ali',
    clientAvatar: 'SA',
    clientCountry: 'Pakistan',
    lastMessage: 'Hi! I need help with my FYP Flutter app project.',
    lastMessageTime: '1 day ago',
    isUnread: false,
    unreadCount: 0,
    orderTitle: 'Custom Offer Discussion',
    orderStatus: 'pending',
    isOnline: false
  },
  {
    id: '5',
    clientName: 'Zainab Ali',
    clientAvatar: 'ZA',
    clientCountry: 'Pakistan',
    lastMessage: 'Great work on the React project! Looking forward to the next milestone.',
    lastMessageTime: '2 days ago',
    isUnread: false,
    unreadCount: 0,
    orderTitle: 'React Dashboard Development',
    orderStatus: 'in_progress',
    isOnline: false
  }
];

interface SellerMessagesDropdownProps {
  className?: string;
}

export default function SellerMessagesDropdown({ className = '' }: SellerMessagesDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = SELLER_CONVERSATIONS.filter(c => c.isUnread).reduce((sum, c) => sum + c.unreadCount, 0);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const filteredConversations = SELLER_CONVERSATIONS.filter(conv =>
    conv.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.orderTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getOrderStatusBadge = (status: string) => {
    const statusConfig = {
      in_progress: { text: 'In Progress', className: 'bg-indigo-100 text-indigo-700' },
      delivered: { text: 'Delivered', className: 'bg-emerald-100 text-emerald-700' },
      pending: { text: 'Pending', className: 'bg-slate-200 text-slate-700' },
      completed: { text: 'Completed', className: 'bg-emerald-100 text-emerald-700' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Message Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
      >
        <MessageSquare className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Messages Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-900">Client Messages</h3>
                {unreadCount > 0 && (
                  <p className="text-xs text-slate-600">{unreadCount} unread</p>
                )}
              </div>
              <Link
                to="/seller-dashboard/inbox"
                onClick={() => setIsOpen(false)}
                className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Open Inbox
              </Link>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search clients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-indigo-50">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-sm font-bold text-slate-900">{unreadCount}</div>
                <div className="text-xs text-slate-600">Unread</div>
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {SELLER_CONVERSATIONS.filter(c => c.orderStatus === 'in_progress').length}
                </div>
                <div className="text-xs text-slate-600">Active</div>
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{SELLER_CONVERSATIONS.length}</div>
                <div className="text-xs text-slate-600">Total</div>
              </div>
            </div>
          </div>

          {/* Conversations List */}
          <div className="max-h-[400px] overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-600 font-medium">No messages found</p>
                <p className="text-sm text-slate-500 mt-1">Try a different search</p>
              </div>
            ) : (
              filteredConversations.map((conversation) => {
                const statusBadge = getOrderStatusBadge(conversation.orderStatus);
                return (
                  <Link
                    key={conversation.id}
                    to={`/seller-dashboard/inbox?conversation=${conversation.id}`}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                      conversation.isUnread ? 'bg-emerald-50/30' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {/* Avatar */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
                          {conversation.clientAvatar}
                        </div>
                        {conversation.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                        )}
                        {conversation.unreadCount > 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                            {conversation.unreadCount}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div>
                            <h4 className={`font-semibold text-sm ${
                              conversation.isUnread ? 'text-slate-900' : 'text-slate-700'
                            }`}>
                              {conversation.clientName}
                            </h4>
                            <span className={`text-xs px-2 py-0.5 rounded ${statusBadge.className}`}>
                              {statusBadge.text}
                            </span>
                          </div>
                          <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                            {conversation.lastMessageTime}
                          </span>
                        </div>

                        <p className={`text-sm line-clamp-2 mb-1 ${
                          conversation.isUnread ? 'text-slate-900 font-medium' : 'text-slate-600'
                        }`}>
                          {conversation.lastMessage}
                        </p>

                        <div className="flex items-center text-xs text-slate-500">
                          <Package className="w-3 h-3 mr-1" />
                          <span className="truncate">{conversation.orderTitle}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>

          {/* Footer - View All Inbox */}
          {filteredConversations.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
              <Link
                to="/seller-dashboard/inbox"
                onClick={() => setIsOpen(false)}
                className="w-full block text-center text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                View Full Inbox →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
