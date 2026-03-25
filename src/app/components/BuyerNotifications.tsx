import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Package, 
  MessageSquare, 
  Star, 
  DollarSign, 
  Clock,
  CheckCircle2,
  AlertCircle,
  Gift,
  TrendingUp,
  X
} from 'lucide-react';

// Mock Buyer Notifications
const BUYER_NOTIFICATIONS = [
  {
    id: '1',
    type: 'delivery',
    icon: Package,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Order delivered!',
    message: 'Shehroz Shafiq delivered your Flutter Mobile App project',
    time: '5 minutes ago',
    isUnread: true,
    actionText: 'Review Now',
    actionLink: '/orders/1'
  },
  {
    id: '2',
    type: 'message',
    icon: MessageSquare,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    title: 'New message from seller',
    message: 'Fatima Khan: "I have completed the MERN stack setup. Please review."',
    time: '2 hours ago',
    isUnread: true,
    actionText: 'Reply',
    actionLink: '/inbox'
  },
  {
    id: '3',
    type: 'offer',
    icon: Gift,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    title: 'Custom offer received',
    message: 'Ahmed Hassan sent you a custom offer for $450',
    time: '5 hours ago',
    isUnread: true,
    actionText: 'View Offer',
    actionLink: '/offers/1'
  },
  {
    id: '4',
    type: 'update',
    icon: Clock,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'Order in progress',
    message: 'Your Data Science Thesis order is 50% complete',
    time: '1 day ago',
    isUnread: false,
    actionText: 'View Order',
    actionLink: '/orders/3'
  },
  {
    id: '5',
    type: 'review',
    icon: Star,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    title: 'Review reminder',
    message: 'Don\'t forget to review your completed order from Bilal Ahmed',
    time: '2 days ago',
    isUnread: false,
    actionText: 'Leave Review',
    actionLink: '/orders/2'
  },
  {
    id: '6',
    type: 'payment',
    icon: DollarSign,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Payment successful',
    message: 'Your payment of $350 was processed successfully',
    time: '3 days ago',
    isUnread: false,
    actionText: 'View Receipt',
    actionLink: '/payments/1'
  },
  {
    id: '7',
    type: 'milestone',
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Milestone completed',
    message: 'Shehroz completed milestone 1 of 3 for your Flutter app',
    time: '4 days ago',
    isUnread: false,
    actionText: 'Review Progress',
    actionLink: '/orders/1'
  }
];

interface BuyerNotificationsProps {
  className?: string;
}

export default function BuyerNotifications({ className = '' }: BuyerNotificationsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(BUYER_NOTIFICATIONS);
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
        className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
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
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-[500px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-600 font-medium">No notifications</p>
                <p className="text-sm text-slate-500 mt-1">We'll notify you when something arrives</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={`px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer group relative ${
                    notification.isUnread ? 'bg-indigo-50/50' : ''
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
                            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                          >
                            {notification.actionText} →
                          </button>
                        )}
                      </div>

                      {/* Unread Indicator */}
                      {notification.isUnread && (
                        <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-indigo-600 rounded-full"></div>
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
              <button className="w-full text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                View all notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
