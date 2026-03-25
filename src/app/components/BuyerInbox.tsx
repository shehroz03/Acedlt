import React, { useState } from 'react';
import { 
  Search, 
  Send, 
  Paperclip, 
  Smile, 
  MoreVertical,
  Phone,
  Video,
  Star,
  MapPin,
  Package,
  Clock,
  CheckCheck,
  Circle,
  Image as ImageIcon,
  X,
  ChevronLeft
} from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router';

// Mock Conversations Data (Buyers talking to Sellers)
const MOCK_CONVERSATIONS = [
  {
    id: '1',
    sellerId: 'seller_123',
    sellerName: 'Shehroz Shafiq',
    sellerAvatar: 'SS',
    sellerLevel: 'Level 2',
    sellerRating: 5.0,
    sellerReviews: 47,
    sellerLocation: 'Lahore, Pakistan',
    sellerMemberSince: 'Jan 2023',
    lastMessage: 'I have completed the Flutter app. Please review it and let me know if you need any changes.',
    lastMessageTime: '5 min ago',
    unreadCount: 2,
    isOnline: true,
    orderTitle: 'Flutter Mobile App Development',
    orderStatus: 'in_progress',
    orderPrice: 350,
    orderDeliveryDate: '2 days',
    messages: [
      {
        id: '1',
        sender: 'buyer',
        text: 'Hi Shehroz! I need a Flutter mobile app for my FYP project.',
        timestamp: '10:30 AM',
        isRead: true
      },
      {
        id: '2',
        sender: 'seller',
        text: 'Hello! I\'d be happy to help with your FYP project. Can you share more details about the requirements?',
        timestamp: '10:32 AM',
        isRead: true
      },
      {
        id: '3',
        sender: 'buyer',
        text: 'Sure! I need an e-commerce app with Firebase backend, payment integration, and push notifications.',
        timestamp: '10:35 AM',
        isRead: true
      },
      {
        id: '4',
        sender: 'seller',
        text: 'Perfect! I have completed similar projects. I can deliver this in 7 days for $350. Does that work for you?',
        timestamp: '10:40 AM',
        isRead: true
      },
      {
        id: '5',
        sender: 'buyer',
        text: 'That sounds great! Let\'s proceed with the order.',
        timestamp: '10:45 AM',
        isRead: true
      },
      {
        id: '6',
        sender: 'seller',
        text: 'Excellent! I\'ve started working on your project. I\'ll keep you updated on the progress.',
        timestamp: 'Yesterday',
        isRead: true
      },
      {
        id: '7',
        sender: 'seller',
        text: 'I have completed the Flutter app. Please review it and let me know if you need any changes.',
        timestamp: '5 min ago',
        isRead: false
      },
      {
        id: '8',
        sender: 'seller',
        text: 'I\'ve also added extra features like dark mode and multi-language support at no additional cost!',
        timestamp: '3 min ago',
        isRead: false
      }
    ]
  },
  {
    id: '2',
    sellerId: 'seller_456',
    sellerName: 'Fatima Khan',
    sellerAvatar: 'FK',
    sellerLevel: 'Top Rated',
    sellerRating: 4.9,
    sellerReviews: 128,
    sellerLocation: 'Karachi, Pakistan',
    sellerMemberSince: 'Mar 2022',
    lastMessage: 'The MERN stack backend is ready. I\'ll send you the demo link shortly.',
    lastMessageTime: '1 hour ago',
    unreadCount: 1,
    isOnline: true,
    orderTitle: 'MERN Stack Web Application',
    orderStatus: 'in_progress',
    orderPrice: 450,
    orderDeliveryDate: '3 days',
    messages: [
      {
        id: '1',
        sender: 'buyer',
        text: 'Hi Fatima! I saw your MERN Stack gig. Can you help with my thesis project?',
        timestamp: '2 days ago',
        isRead: true
      },
      {
        id: '2',
        sender: 'seller',
        text: 'Absolutely! I specialize in MERN stack development. What\'s your project about?',
        timestamp: '2 days ago',
        isRead: true
      },
      {
        id: '3',
        sender: 'buyer',
        text: 'I need a task management system with real-time updates and authentication.',
        timestamp: '2 days ago',
        isRead: true
      },
      {
        id: '4',
        sender: 'seller',
        text: 'The MERN stack backend is ready. I\'ll send you the demo link shortly.',
        timestamp: '1 hour ago',
        isRead: false
      }
    ]
  },
  {
    id: '3',
    sellerId: 'seller_789',
    sellerName: 'Ahmed Hassan',
    sellerAvatar: 'AH',
    sellerLevel: 'Level 1',
    sellerRating: 4.8,
    sellerReviews: 32,
    sellerLocation: 'Islamabad, Pakistan',
    sellerMemberSince: 'Jul 2023',
    lastMessage: 'Thank you! I will start working on your data science project today.',
    lastMessageTime: '3 hours ago',
    unreadCount: 0,
    isOnline: false,
    orderTitle: 'Data Science & ML Project',
    orderStatus: 'active',
    orderPrice: 280,
    orderDeliveryDate: '5 days',
    messages: [
      {
        id: '1',
        sender: 'buyer',
        text: 'Hi Ahmed! Do you work on data science projects?',
        timestamp: '5 hours ago',
        isRead: true
      },
      {
        id: '2',
        sender: 'seller',
        text: 'Yes, I do! I can help with Python, machine learning, and data analysis.',
        timestamp: '4 hours ago',
        isRead: true
      },
      {
        id: '3',
        sender: 'buyer',
        text: 'Great! I need help with a predictive model for my research.',
        timestamp: '3 hours ago',
        isRead: true
      },
      {
        id: '4',
        sender: 'seller',
        text: 'Thank you! I will start working on your data science project today.',
        timestamp: '3 hours ago',
        isRead: true
      }
    ]
  }
];

export default function BuyerInbox() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const conversationIdFromUrl = searchParams.get('conversation');
  const sellerIdFromUrl = searchParams.get('seller');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');
  const [showSellerProfile, setShowSellerProfile] = useState(true);
  const [isMobileView, setIsMobileView] = useState(false);

  // Find or create conversation
  let selectedConversation = MOCK_CONVERSATIONS.find(
    conv => conv.id === conversationIdFromUrl || conv.sellerId === sellerIdFromUrl
  );

  // If seller ID provided but no conversation exists, create new one
  if (sellerIdFromUrl && !selectedConversation) {
    selectedConversation = {
      id: 'new_' + sellerIdFromUrl,
      sellerId: sellerIdFromUrl,
      sellerName: 'Shehroz Shafiq',
      sellerAvatar: 'SS',
      sellerLevel: 'Level 2',
      sellerRating: 5.0,
      sellerReviews: 47,
      sellerLocation: 'Lahore, Pakistan',
      sellerMemberSince: 'Jan 2023',
      lastMessage: '',
      lastMessageTime: 'Just now',
      unreadCount: 0,
      isOnline: true,
      orderTitle: 'New Conversation',
      orderStatus: 'pending',
      orderPrice: 0,
      orderDeliveryDate: '',
      messages: []
    };
  }

  const filteredConversations = MOCK_CONVERSATIONS.filter(conv =>
    conv.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.orderTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim() && selectedConversation) {
      console.log('Sending message:', messageText);
      setMessageText('');
    }
  };

  const handleSelectConversation = (conversationId: string) => {
    navigate(`/inbox?conversation=${conversationId}`);
    setIsMobileView(true);
  };

  const handleBackToList = () => {
    setIsMobileView(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <div className="max-w-[1600px] mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Inbox</h1>
          <p className="text-slate-600">Chat with your sellers</p>
        </div>

        {/* Three Column Layout */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 h-[calc(100vh-200px)]">
            
            {/* LEFT: Conversations List */}
            <div className={`lg:col-span-3 border-r border-slate-200 flex flex-col ${
              isMobileView && selectedConversation ? 'hidden lg:flex' : ''
            }`}>
              {/* Search */}
              <div className="p-4 border-b border-slate-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm"
                  />
                </div>
              </div>

              {/* Conversations List */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => handleSelectConversation(conv.id)}
                    className={`w-full p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors text-left ${
                      selectedConversation?.id === conv.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {/* Avatar */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
                          {conv.sellerAvatar}
                        </div>
                        {conv.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                        )}
                        {conv.unreadCount > 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                            {conv.unreadCount}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-semibold text-sm text-slate-900 truncate">
                            {conv.sellerName}
                          </h4>
                          <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                            {conv.lastMessageTime}
                          </span>
                        </div>
                        <p className="text-xs text-indigo-600 mb-1">{conv.sellerLevel}</p>
                        <p className="text-sm text-slate-600 line-clamp-2">
                          {conv.lastMessage}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* CENTER: Chat Interface */}
            <div className={`lg:col-span-6 flex flex-col ${
              !selectedConversation || (!isMobileView && !selectedConversation) ? 'hidden lg:flex' : ''
            }`}>
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={handleBackToList}
                        className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
                          {selectedConversation.sellerAvatar}
                        </div>
                        {selectedConversation.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-slate-900">{selectedConversation.sellerName}</h3>
                        <p className="text-xs text-slate-600">
                          {selectedConversation.isOnline ? 'Online' : 'Offline'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg">
                        <Phone className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg">
                        <Video className="w-5 h-5 text-slate-600" />
                      </button>
                      <button 
                        onClick={() => setShowSellerProfile(!showSellerProfile)}
                        className="p-2 hover:bg-slate-100 rounded-lg lg:hidden"
                      >
                        <MoreVertical className="w-5 h-5 text-slate-600" />
                      </button>
                    </div>
                  </div>

                  {/* Messages Area */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {selectedConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${message.sender === 'buyer' ? 'order-2' : 'order-1'}`}>
                          <div
                            className={`rounded-xl px-4 py-2 ${
                              message.sender === 'buyer'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-white text-slate-900 border border-slate-200'
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                          </div>
                          <div className={`flex items-center space-x-1 mt-1 ${
                            message.sender === 'buyer' ? 'justify-end' : 'justify-start'
                          }`}>
                            <span className="text-xs text-slate-500">{message.timestamp}</span>
                            {message.sender === 'buyer' && (
                              <CheckCheck className={`w-3 h-3 ${message.isRead ? 'text-indigo-600' : 'text-slate-400'}`} />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-slate-200 bg-white">
                    <div className="flex items-end space-x-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Paperclip className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <ImageIcon className="w-5 h-5 text-slate-600" />
                      </button>
                      
                      <div className="flex-1">
                        <textarea
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleSendMessage();
                            }
                          }}
                          placeholder="Type your message..."
                          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:outline-none resize-none"
                          rows={2}
                        />
                      </div>

                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Smile className="w-5 h-5 text-slate-600" />
                      </button>
                      
                      <button
                        onClick={handleSendMessage}
                        disabled={!messageText.trim()}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-10 h-10 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No conversation selected</h3>
                    <p className="text-slate-600">Choose a conversation to start messaging</p>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Seller Profile Sidebar */}
            {selectedConversation && (
              <div className={`lg:col-span-3 border-l border-slate-200 overflow-y-auto bg-slate-50 ${
                !showSellerProfile ? 'hidden lg:block' : ''
              }`}>
                <div className="p-6">
                  {/* Seller Info */}
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                      {selectedConversation.sellerAvatar}
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{selectedConversation.sellerName}</h3>
                    <p className="text-sm text-indigo-600 mb-2">{selectedConversation.sellerLevel}</p>
                    
                    <div className="flex items-center justify-center space-x-2 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-slate-900">{selectedConversation.sellerRating}</span>
                        <span className="text-sm text-slate-600">({selectedConversation.sellerReviews})</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center space-x-1 text-sm text-slate-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedConversation.sellerLocation}</span>
                    </div>

                    <p className="text-xs text-slate-500">Member since {selectedConversation.sellerMemberSince}</p>
                  </div>

                  {/* Active Order */}
                  {selectedConversation.orderTitle && (
                    <div className="bg-white rounded-lg p-4 mb-4 border border-slate-200">
                      <h4 className="font-semibold text-sm text-slate-900 mb-3 flex items-center">
                        <Package className="w-4 h-4 mr-2 text-indigo-600" />
                        Active Order
                      </h4>
                      <p className="text-sm text-slate-700 mb-2">{selectedConversation.orderTitle}</p>
                      {selectedConversation.orderPrice > 0 && (
                        <>
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-slate-600">Price:</span>
                            <span className="font-semibold text-slate-900">${selectedConversation.orderPrice}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-600">Delivery:</span>
                            <span className="text-slate-900">{selectedConversation.orderDeliveryDate}</span>
                          </div>
                        </>
                      )}
                      <button className="w-full mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors">
                        View Order Details
                      </button>
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="space-y-2">
                    <button className="w-full px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-200 transition-colors">
                      View Seller Profile
                    </button>
                    <button className="w-full px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-200 transition-colors">
                      View Seller Gigs
                    </button>
                    <button className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors">
                      Place Custom Order
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
