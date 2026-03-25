import React, { useState } from 'react';
import { 
  Search, 
  Star, 
  Clock,
  MapPin,
  Calendar,
  TrendingUp,
  Award,
  Shield,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  ChevronDown,
  Filter,
  CheckCheck,
  Image as ImageIcon,
  File,
  AlertCircle,
  X,
  ThumbsUp,
  MessageSquare,
  DollarSign,
  Package
} from 'lucide-react';
import SellerDashboardNav from './SellerDashboardNav';

// Mock Conversations Data
const MOCK_CONVERSATIONS = [
  {
    id: '1',
    clientName: 'Ahmed Hassan',
    clientAvatar: 'AH',
    clientCountry: 'Pakistan',
    lastMessage: 'Please review and, if everything looks good, feel free to mark the order as complete.',
    lastMessageTime: '8:26 PM',
    lastMessageDate: 'Jan 07',
    unread: false,
    isPinned: true,
    orderStatus: 'in_progress',
    orderTitle: 'Flutter Mobile App Development',
    clientSince: 'May 2023',
    totalOrders: 3,
    totalSpent: 950,
    clientRating: 5.0,
    clientReviews: 12,
    isOnline: true
  },
  {
    id: '2',
    clientName: 'Fatima Khan',
    clientAvatar: 'FK',
    clientCountry: 'Pakistan',
    lastMessage: 'Thank you so much! The app is working perfectly now.',
    lastMessageTime: '2:15 PM',
    lastMessageDate: 'Jan 06',
    unread: true,
    unreadCount: 2,
    isPinned: false,
    orderStatus: 'delivered',
    orderTitle: 'MERN Stack Web Application',
    clientSince: 'Dec 2023',
    totalOrders: 2,
    totalSpent: 650,
    clientRating: 5.0,
    clientReviews: 8,
    isOnline: false
  },
  {
    id: '3',
    clientName: 'Bilal Ahmed',
    clientAvatar: 'BA',
    clientCountry: 'Pakistan',
    lastMessage: 'Can you add the Firebase authentication as we discussed?',
    lastMessageTime: '11:30 AM',
    lastMessageDate: 'Jan 06',
    unread: false,
    isPinned: false,
    orderStatus: 'in_progress',
    orderTitle: 'Flutter Mobile App',
    clientSince: 'Aug 2024',
    totalOrders: 1,
    totalSpent: 350,
    clientRating: 4.8,
    clientReviews: 5,
    isOnline: true
  },
  {
    id: '4',
    clientName: 'Sara Ali',
    clientAvatar: 'SA',
    clientCountry: 'Pakistan',
    lastMessage: 'Hi! I need help with my FYP Flutter app project.',
    lastMessageTime: '9:45 AM',
    lastMessageDate: 'Jan 05',
    unread: false,
    isPinned: false,
    orderStatus: 'pending',
    orderTitle: 'Custom Offer Discussion',
    clientSince: 'Jan 2025',
    totalOrders: 0,
    totalSpent: 0,
    clientRating: null,
    clientReviews: 0,
    isOnline: false
  }
];

// Mock Messages for Active Conversation
const MOCK_MESSAGES = [
  {
    id: '1',
    senderId: '1',
    senderName: 'Ahmed Hassan',
    senderAvatar: 'AH',
    message: 'Hi Alon, I need the Google Maps API integrated with real-time location tracking.',
    timestamp: '8:20 PM',
    date: 'Jan 07',
    isMe: false,
    type: 'text'
  },
  {
    id: '2',
    senderId: 'me',
    senderName: 'Me',
    senderAvatar: 'SS',
    message: 'Sure! I can integrate Google Maps with real-time location tracking. Would you also need route optimization?',
    timestamp: '8:22 PM',
    date: 'Jan 07',
    isMe: true,
    type: 'text'
  },
  {
    id: '3',
    senderId: '1',
    senderName: 'Ahmed Hassan',
    senderAvatar: 'AH',
    message: 'Yes please! That would be perfect for my tourism app.',
    timestamp: '8:23 PM',
    date: 'Jan 07',
    isMe: false,
    type: 'text'
  },
  {
    id: '4',
    senderId: 'me',
    senderName: 'Me',
    senderAvatar: 'SS',
    message: 'Great! I\'ve completed the integration. Please check the latest build I sent.',
    timestamp: '8:25 PM',
    date: 'Jan 07',
    isMe: true,
    type: 'text'
  },
  {
    id: '5',
    senderId: '1',
    senderName: 'Ahmed Hassan',
    senderAvatar: 'AH',
    message: 'Each record includes place ID, name, full address, city, coordinates, types, rating, reviews count, phone, website, Google Maps URL and a "hasinstagram" flag.',
    timestamp: '8:26 PM',
    date: 'Jan 07',
    isMe: false,
    type: 'text'
  },
  {
    id: '6',
    senderId: '1',
    senderName: 'Ahmed Hassan',
    senderAvatar: 'AH',
    message: 'Please review and, if everything looks good, feel free to mark the order as complete.',
    timestamp: '8:26 PM',
    date: 'Jan 07',
    isMe: false,
    type: 'text'
  },
  {
    id: '7',
    senderId: 'me',
    senderName: 'Me',
    senderAvatar: 'SS',
    message: 'Hi Alon,\nGive me review of my work',
    timestamp: '5:28 PM',
    date: 'Jan 07',
    isMe: true,
    type: 'text',
    isRead: true
  }
];

// Client Order History (for right sidebar)
const CLIENT_ORDER_HISTORY = [
  {
    id: '1',
    title: 'Flutter Mobile App Development',
    price: 350,
    status: 'completed',
    date: 'Dec 15, 2024',
    rating: 5.0,
    review: 'Outstanding work! Very professional and delivered on time.'
  },
  {
    id: '2',
    title: 'Firebase Backend Setup',
    price: 250,
    status: 'completed',
    date: 'Oct 20, 2024',
    rating: 5.0,
    review: 'Excellent Firebase integration. Highly recommended!'
  },
  {
    id: '3',
    title: 'Flutter App UI Design',
    price: 350,
    status: 'in_progress',
    date: 'Jan 05, 2025',
    rating: null,
    review: null
  }
];

// Conversation List Item Component
interface ConversationItemProps {
  conversation: typeof MOCK_CONVERSATIONS[0];
  isActive: boolean;
  onClick: () => void;
}

function ConversationItem({ conversation, isActive, onClick }: ConversationItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-3 flex items-start space-x-3 hover:bg-slate-50 transition-colors border-l-4 ${
        isActive
          ? 'bg-indigo-50 border-indigo-600'
          : 'border-transparent'
      }`}
    >
      <div className="relative flex-shrink-0">
        <div className={`w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold`}>
          {conversation.clientAvatar}
        </div>
        {conversation.isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between mb-1">
          <div className="flex items-center space-x-2">
            <h3 className={`font-semibold text-sm ${
              conversation.unread ? 'text-slate-900' : 'text-slate-700'
            }`}>
              {conversation.clientName}
            </h3>
            {conversation.isPinned && (
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            )}
          </div>
          <span className="text-xs text-slate-500">{conversation.lastMessageTime}</span>
        </div>

        <p className={`text-sm line-clamp-2 mb-1 ${
          conversation.unread ? 'text-slate-900 font-medium' : 'text-slate-500'
        }`}>
          {conversation.lastMessage}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{conversation.orderTitle}</span>
          {conversation.unread && conversation.unreadCount && (
            <span className="px-2 py-0.5 bg-indigo-600 text-white text-xs rounded-full font-medium">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

// Message Bubble Component
interface MessageBubbleProps {
  message: typeof MOCK_MESSAGES[0];
}

function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div className={`flex items-start space-x-3 ${message.isMe ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 ${
        message.isMe ? 'bg-slate-700' : 'bg-indigo-600'
      }`}>
        {message.senderAvatar}
      </div>

      <div className={`flex flex-col ${message.isMe ? 'items-end' : 'items-start'} max-w-[70%]`}>
        <div className={`px-4 py-2.5 rounded-2xl ${
          message.isMe
            ? 'bg-slate-700 text-white'
            : 'bg-slate-100 text-slate-900'
        }`}>
          <p className="text-sm whitespace-pre-wrap">{message.message}</p>
        </div>
        <div className="flex items-center space-x-2 mt-1 px-1">
          <span className="text-xs text-slate-500">{message.timestamp}</span>
          {message.isMe && message.isRead && (
            <CheckCheck className="w-3 h-3 text-indigo-600" />
          )}
        </div>
      </div>
    </div>
  );
}

// Client Info Sidebar Component
interface ClientInfoSidebarProps {
  conversation: typeof MOCK_CONVERSATIONS[0];
  onClose?: () => void;
}

function ClientInfoSidebar({ conversation, onClose }: ClientInfoSidebarProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'orders'>('info');

  return (
    <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 z-10">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900">About {conversation.clientName.split(' ')[0]}</h3>
          <button onClick={onClose} className="lg:hidden p-1 hover:bg-slate-100 rounded">
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Client Profile */}
      <div className="px-6 py-6 border-b border-slate-200">
        <div className="flex flex-col items-center text-center mb-4">
          <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold mb-3 relative">
            {conversation.clientAvatar}
            {conversation.isOnline && (
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-1">{conversation.clientName}</h2>
          <div className="flex items-center text-sm text-slate-600 mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            {conversation.clientCountry}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-slate-900">{conversation.totalOrders}</div>
            <div className="text-xs text-slate-600">Orders</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-slate-900">${conversation.totalSpent}</div>
            <div className="text-xs text-slate-600">Spent</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <div className="flex">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 px-6 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'info'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            With you
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 px-6 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'orders'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            On Fiverr
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'info' && (
        <div className="px-6 py-4 space-y-6">
          {/* Member Since */}
          <div>
            <div className="flex items-center text-sm text-slate-600 mb-1">
              <Calendar className="w-4 h-4 mr-2" />
              On Fiverr since
            </div>
            <div className="font-semibold text-slate-900">{conversation.clientSince}</div>
          </div>

          {/* English Level */}
          <div>
            <div className="text-sm text-slate-600 mb-1">From</div>
            <div className="font-semibold text-slate-900">{conversation.clientCountry}</div>
          </div>

          <div>
            <div className="text-sm text-slate-600 mb-1">English</div>
            <div className="font-semibold text-slate-900">Fluent</div>
          </div>

          {/* Activity */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold text-slate-900">Activity</div>
              <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded">
                PLUS
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              As a <span className="font-semibold">Seller Plus</span> member, you get more insights on {conversation.clientName.split(' ')[0]}.
            </p>
          </div>

          {/* Metrics */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-3">
              Metrics below reflect past orders with public reviews, except where noted.
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-slate-700">
                  <Package className="w-4 h-4 mr-2 text-slate-500" />
                  Orders with you
                </div>
                <div className="font-semibold text-slate-900">{conversation.totalOrders}</div>
              </div>

              {conversation.clientRating && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-700">
                    <Star className="w-4 h-4 mr-2 text-slate-500" />
                    Avg. rating given
                  </div>
                  <div className="flex items-center font-semibold text-slate-900">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    {conversation.clientRating}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-slate-700">
                  <DollarSign className="w-4 h-4 mr-2 text-slate-500" />
                  Total spent
                </div>
                <div className="font-semibold text-slate-900">${conversation.totalSpent}</div>
              </div>

              {conversation.clientReviews > 0 && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-700">
                    <MessageSquare className="w-4 h-4 mr-2 text-slate-500" />
                    Reviews given
                  </div>
                  <div className="font-semibold text-slate-900">{conversation.clientReviews}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="px-6 py-4 space-y-4">
          <div className="text-sm font-semibold text-slate-900 mb-3">
            Order History ({CLIENT_ORDER_HISTORY.length})
          </div>

          {CLIENT_ORDER_HISTORY.map((order) => (
            <div key={order.id} className="bg-slate-50 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-slate-900 text-sm">{order.title}</h4>
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  order.status === 'completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : order.status === 'in_progress'
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-slate-200 text-slate-700'
                }`}>
                  {order.status === 'completed' ? 'Completed' : order.status === 'in_progress' ? 'In Progress' : 'Pending'}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-600">{order.date}</span>
                <span className="font-semibold text-slate-900">${order.price}</span>
              </div>

              {order.rating && (
                <div className="pt-2 border-t border-slate-200">
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < order.rating!
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'fill-slate-300 text-slate-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs text-slate-600">{order.rating}</span>
                  </div>
                  {order.review && (
                    <p className="text-xs text-slate-600 italic">"{order.review}"</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Main Seller Inbox Component
export default function SellerInbox() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedConversation, setSelectedConversation] = useState(MOCK_CONVERSATIONS[0]);
  const [messageInput, setMessageInput] = useState('');
  const [showClientInfo, setShowClientInfo] = useState(true);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // In real app, send message here
      console.log('Sending:', messageInput);
      setMessageInput('');
    }
  };

  const filteredConversations = MOCK_CONVERSATIONS.filter(conv =>
    conv.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <SellerDashboardNav />

      <div className="flex-1 flex">
        {/* Conversations List */}
        <div className="w-80 bg-white border-r border-slate-200 flex flex-col">
          {/* Header */}
          <div className="px-4 py-4 border-b border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">All messages</h2>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <Filter className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conv) => (
              <ConversationItem
                key={conv.id}
                conversation={conv}
                isActive={selectedConversation.id === conv.id}
                onClick={() => setSelectedConversation(conv)}
              />
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
                  {selectedConversation.clientAvatar}
                </div>
                {selectedConversation.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{selectedConversation.clientName}</h3>
                <p className="text-sm text-slate-500">
                  {selectedConversation.isOnline ? 'Online' : `Last seen ${selectedConversation.lastMessageDate}`}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowClientInfo(!showClientInfo)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Star className={`w-5 h-5 ${selectedConversation.isPinned ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'}`} />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>

          {/* Order Context Bar */}
          <div className="px-6 py-3 bg-indigo-50 border-b border-indigo-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Package className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{selectedConversation.orderTitle}</p>
                  <p className="text-xs text-slate-600">Order #{selectedConversation.id} • 
                    <span className={`ml-1 ${
                      selectedConversation.orderStatus === 'in_progress' ? 'text-indigo-600' :
                      selectedConversation.orderStatus === 'delivered' ? 'text-emerald-600' :
                      'text-slate-600'
                    }`}>
                      {selectedConversation.orderStatus === 'in_progress' ? 'In Progress' :
                       selectedConversation.orderStatus === 'delivered' ? 'Delivered' : 'Pending'}
                    </span>
                  </p>
                </div>
              </div>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                View Order
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {/* Date Divider */}
            <div className="flex items-center justify-center">
              <div className="px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-600 font-medium">
                {MOCK_MESSAGES[0].date}
              </div>
            </div>

            {MOCK_MESSAGES.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>

          {/* Message Input */}
          <div className="px-6 py-4 border-t border-slate-200">
            <div className="flex items-end space-x-3">
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-slate-600" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ImageIcon className="w-5 h-5 text-slate-600" />
              </button>

              <div className="flex-1 relative">
                <textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type a message..."
                  rows={1}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none resize-none"
                />
              </div>

              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <Smile className="w-5 h-5 text-slate-600" />
              </button>

              <button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-between mt-3">
              <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                Create an offer
              </button>
              <div className="text-xs text-slate-500">
                Press Enter to send • Shift+Enter for new line
              </div>
            </div>
          </div>
        </div>

        {/* Client Info Sidebar */}
        {showClientInfo && (
          <ClientInfoSidebar
            conversation={selectedConversation}
            onClose={() => setShowClientInfo(false)}
          />
        )}
      </div>
    </div>
  );
}
