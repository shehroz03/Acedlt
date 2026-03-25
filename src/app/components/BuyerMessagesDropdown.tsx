import React, { useState, useRef, useEffect } from 'react';
import { Mail, Send, Clock, CheckCheck, Search, X } from 'lucide-react';
import { Link } from 'react-router';

// Mock Buyer Messages/Conversations
const BUYER_CONVERSATIONS = [
  {
    id: '1',
    sellerName: 'Shehroz Shafiq',
    sellerAvatar: 'SS',
    sellerLevel: 'Level 2',
    lastMessage: 'I have completed the Flutter app. Please review it.',
    lastMessageTime: '5 min ago',
    isUnread: true,
    unreadCount: 2,
    orderTitle: 'Flutter Mobile App',
    isOnline: true
  },
  {
    id: '2',
    sellerName: 'Fatima Khan',
    sellerAvatar: 'FK',
    sellerLevel: 'Top Rated',
    lastMessage: 'The MERN stack backend is ready. I\'ll send you the demo link.',
    lastMessageTime: '1 hour ago',
    isUnread: true,
    unreadCount: 1,
    orderTitle: 'MERN Stack Web App',
    isOnline: true
  },
  {
    id: '3',
    sellerName: 'Ahmed Hassan',
    sellerAvatar: 'AH',
    sellerLevel: 'Level 1',
    lastMessage: 'Thank you! I will start working on your project today.',
    lastMessageTime: '3 hours ago',
    isUnread: false,
    unreadCount: 0,
    orderTitle: 'Data Science Project',
    isOnline: false
  },
  {
    id: '4',
    sellerName: 'Bilal Ahmed',
    sellerAvatar: 'BA',
    sellerLevel: 'Level 2',
    lastMessage: 'Sure, I can add Firebase authentication to your app.',
    lastMessageTime: '1 day ago',
    isUnread: false,
    unreadCount: 0,
    orderTitle: 'Mobile App Development',
    isOnline: false
  },
  {
    id: '5',
    sellerName: 'Sara Ali',
    sellerAvatar: 'SA',
    sellerLevel: 'New Seller',
    lastMessage: 'I would love to help with your thesis. Let me send you a custom offer.',
    lastMessageTime: '2 days ago',
    isUnread: false,
    unreadCount: 0,
    orderTitle: 'Thesis Writing',
    isOnline: false
  }
];

interface BuyerMessagesDropdownProps {
  className?: string;
}

export default function BuyerMessagesDropdown({ className = '' }: BuyerMessagesDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = BUYER_CONVERSATIONS.filter(c => c.isUnread).reduce((sum, c) => sum + c.unreadCount, 0);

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

  const filteredConversations = BUYER_CONVERSATIONS.filter(conv =>
    conv.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.orderTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Mail Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <Mail className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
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
                <h3 className="font-bold text-slate-900">Messages</h3>
                {unreadCount > 0 && (
                  <p className="text-xs text-slate-600">{unreadCount} unread</p>
                )}
              </div>
              <Link
                to="/inbox"
                onClick={() => setIsOpen(false)}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View All
              </Link>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="max-h-[400px] overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <Mail className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-600 font-medium">No messages found</p>
                <p className="text-sm text-slate-500 mt-1">Try a different search</p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <Link
                  key={conversation.id}
                  to={`/inbox/${conversation.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                    conversation.isUnread ? 'bg-indigo-50/30' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
                        {conversation.sellerAvatar}
                      </div>
                      {conversation.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                      )}
                      {conversation.unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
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
                            {conversation.sellerName}
                          </h4>
                          <p className="text-xs text-indigo-600">{conversation.sellerLevel}</p>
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
                        <Clock className="w-3 h-3 mr-1" />
                        <span className="truncate">{conversation.orderTitle}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* Footer - Quick Actions */}
          {filteredConversations.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-600">
                {filteredConversations.length} conversation{filteredConversations.length !== 1 ? 's' : ''}
              </span>
              <Link
                to="/inbox"
                onClick={() => setIsOpen(false)}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center"
              >
                Open Inbox
                <Send className="w-3 h-3 ml-1" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
