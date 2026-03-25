import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  ShoppingCart, 
  MessageSquare, 
  Star, 
  DollarSign, 
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Award,
  Users,
  Clock,
  X,
  Package
} from 'lucide-react';

// Mock Seller Notifications
const SELLER_NOTIFICATIONS = [
  {
    id: '1',
    type: 'new_order',
    icon: ShoppingCart,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'New order received! 🎉',
    message: 'Ahmed Hassan ordered "Flutter Mobile App Development" for $350',
    time: '10 minutes ago',
    isUnread: true,
    actionText: 'View Order',
    actionLink: '/seller-dashboard/orders'
  },
  {
    id: '2',
    type: 'message',
    icon: MessageSquare,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    title: 'New message from buyer',
    message: 'Fatima Khan: "Can you add the Firebase authentication?"',
    time: '1 hour ago',
    isUnread: true,
    actionText: 'Reply',
    actionLink: '/seller-dashboard/inbox'
  },
  {
    id: '3',
    type: 'review',
    icon: Star,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    title: 'New 5-star review! ⭐',
    message: 'Bilal Ahmed left you a glowing review: "Outstanding work on my FYP!"',
    time: '3 hours ago',
    isUnread: true,
    actionText: 'View Review',
    actionLink: '/seller-dashboard/profile'
  },
  {
    id: '4',
    type: 'earning',
    icon: DollarSign,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Payment received',
    message: 'You earned $300 from completed order #ORD-1234',
    time: '5 hours ago',
    isUnread: true,
    actionText: 'View Earnings',
    actionLink: '/seller-dashboard/earnings'
  },
  {
    id: '5',
    type: 'milestone',
    icon: CheckCircle2,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'Milestone approved',
    message: 'Sara Ali approved milestone 2 of your MERN Stack project',
    time: '1 day ago',
    isUnread: false,
    actionText: 'Continue Work',
    actionLink: '/seller-dashboard/orders'
  },
  {
    id: '6',
    type: 'achievement',
    icon: Award,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    title: 'Achievement unlocked! 🏆',
    message: 'Congratulations! You\'ve reached Level 2 Seller status',
    time: '2 days ago',
    isUnread: false,
    actionText: 'View Badge',
    actionLink: '/seller-dashboard/profile'
  },
  {
    id: '7',
    type: 'order_update',
    icon: Package,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    title: 'Order deadline approaching',
    message: 'Order #ORD-1230 is due in 2 hours',
    time: '3 days ago',
    isUnread: false,
    actionText: 'Deliver Now',
    actionLink: '/seller-dashboard/orders'
  },
  {
    id: '8',
    type: 'analytics',
    icon: TrendingUp,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Your gig is trending! 📈',
    message: 'Your "Flutter Mobile App" gig had 45 views this week',
    time: '4 days ago',
    isUnread: false,
    actionText: 'View Stats',
    actionLink: '/seller-dashboard/analytics'
  },
  {
    id: '9',
    type: 'tip',
    icon: DollarSign,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    title: 'You received a tip!',
    message: 'Ahmed Hassan tipped you $20 for exceptional service',
    time: '5 days ago',
    isUnread: false,
    actionText: 'Say Thanks',
    actionLink: '/seller-dashboard/inbox'
  }
];

interface SellerNotificationsProps {
  className?: string;
}

export default function SellerNotifications({ className = '' }: SellerNotificationsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(SELLER_NOTIFICATIONS);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => n.isUnread).length;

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

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, isUnread: false } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isUnread: false }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Bell Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notifications Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div>
              <h3 className="font-bold text-slate-900">Notifications</h3>
              {unreadCount > 0 && (
                <p className="text-xs text-slate-600">{unreadCount} unread</p>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* Quick Stats */}
          <div className="px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-indigo-50">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-lg font-bold text-slate-900">3</div>
                <div className="text-xs text-slate-600">New Orders</div>
              </div>
              <div>
                <div className="text-lg font-bold text-slate-900">12</div>
                <div className="text-xs text-slate-600">Messages</div>
              </div>
              <div>
                <div className="text-lg font-bold text-slate-900">$950</div>
                <div className="text-xs text-slate-600">This Week</div>
              </div>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-[450px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-600 font-medium">No notifications</p>
                <p className="text-sm text-slate-500 mt-1">You're all caught up!</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={`px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer group relative ${
                    notification.isUnread ? 'bg-emerald-50/30' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-full ${notification.iconBg} flex items-center justify-center flex-shrink-0`}>
                      <notification.icon className={`w-5 h-5 ${notification.iconColor}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className={`text-sm font-semibold ${
                          notification.isUnread ? 'text-slate-900' : 'text-slate-700'
                        }`}>
                          {notification.title}
                        </h4>
                        
                        {/* Delete Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-200 rounded transition-opacity"
                        >
                          <X className="w-4 h-4 text-slate-500" />
                        </button>
                      </div>
                      
                      <p className="text-sm text-slate-600 mt-0.5 line-clamp-2">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-slate-500">{notification.time}</span>
                        {notification.actionText && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              // Navigate to action link
                              console.log('Navigate to:', notification.actionLink);
                            }}
                            className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                          >
                            {notification.actionText} →
                          </button>
                        )}
                      </div>

                      {/* Unread Indicator */}
                      {notification.isUnread && (
                        <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-emerald-600 rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
              <button className="w-full text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                View all notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
