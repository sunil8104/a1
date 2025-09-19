import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { 
  Send, 
  Paperclip, 
  Phone, 
  Video, 
  MoreVertical,
  Search,
  Users,
  MessageCircle,
  Clock,
  Check,
  CheckCheck,
  Image as ImageIcon,
  File,
  Smile
} from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderType: 'client' | 'vendor';
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  status: 'sent' | 'delivered' | 'read';
  fileUrl?: string;
  fileName?: string;
}

interface Chat {
  id: string;
  clientId: string;
  clientName: string;
  vendorId: string;
  vendorName: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  status: 'active' | 'archived';
}

const ChatSystem: React.FC = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock data
  const [chats] = useState<Chat[]>([
    {
      id: 'chat1',
      clientId: 'CL001',
      clientName: 'Priya Sharma',
      vendorId: 'VD001',
      vendorName: 'Royal Palace Gardens',
      lastMessage: 'Can we schedule a venue visit this weekend?',
      lastMessageTime: new Date('2024-01-25T14:30:00'),
      unreadCount: 2,
      status: 'active'
    },
    {
      id: 'chat2',
      clientId: 'CL002',
      clientName: 'Anjali Patel',
      vendorId: 'VD002',
      vendorName: 'Capture Moments Studio',
      lastMessage: 'Thank you for the portfolio samples!',
      lastMessageTime: new Date('2024-01-25T12:15:00'),
      unreadCount: 0,
      status: 'active'
    }
  ]);

  const [messages, setMessages] = useState<Record<string, Message[]>>({
    chat1: [
      {
        id: 'msg1',
        senderId: 'CL001',
        senderName: 'Priya Sharma',
        senderType: 'client',
        content: 'Hi! I\'m interested in booking your venue for my wedding in June.',
        timestamp: new Date('2024-01-25T10:00:00'),
        type: 'text',
        status: 'read'
      },
      {
        id: 'msg2',
        senderId: 'VD001',
        senderName: 'Royal Palace Gardens',
        senderType: 'vendor',
        content: 'Hello Priya! Congratulations on your upcoming wedding. We\'d be delighted to host your special day. June is a popular month, let me check our availability.',
        timestamp: new Date('2024-01-25T10:15:00'),
        type: 'text',
        status: 'read'
      },
      {
        id: 'msg3',
        senderId: 'VD001',
        senderName: 'Royal Palace Gardens',
        senderType: 'vendor',
        content: 'We have June 15th and 22nd available. Would you like to schedule a venue visit?',
        timestamp: new Date('2024-01-25T10:16:00'),
        type: 'text',
        status: 'read'
      },
      {
        id: 'msg4',
        senderId: 'CL001',
        senderName: 'Priya Sharma',
        senderType: 'client',
        content: 'Can we schedule a venue visit this weekend?',
        timestamp: new Date('2024-01-25T14:30:00'),
        type: 'text',
        status: 'delivered'
      }
    ],
    chat2: [
      {
        id: 'msg5',
        senderId: 'CL002',
        senderName: 'Anjali Patel',
        senderType: 'client',
        content: 'Could you share some portfolio samples for outdoor wedding photography?',
        timestamp: new Date('2024-01-25T11:00:00'),
        type: 'text',
        status: 'read'
      },
      {
        id: 'msg6',
        senderId: 'VD002',
        senderName: 'Capture Moments Studio',
        senderType: 'vendor',
        content: 'Absolutely! Here are some of our recent outdoor wedding shots.',
        timestamp: new Date('2024-01-25T11:30:00'),
        type: 'text',
        status: 'read'
      },
      {
        id: 'msg7',
        senderId: 'CL002',
        senderName: 'Anjali Patel',
        senderType: 'client',
        content: 'Thank you for the portfolio samples!',
        timestamp: new Date('2024-01-25T12:15:00'),
        type: 'text',
        status: 'read'
      }
    ]
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeChat]);

  const sendMessage = () => {
    if (!message.trim() || !activeChat) return;

    const newMessage: Message = {
      id: `msg${Date.now()}`,
      senderId: 'current_user',
      senderName: 'You',
      senderType: 'client',
      content: message,
      timestamp: new Date(),
      type: 'text',
      status: 'sent'
    };

    setMessages(prev => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] || []), newMessage]
    }));

    setMessage('');
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const getMessageStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <Check className="h-3 w-3 text-gray-400" />;
      case 'delivered':
        return <CheckCheck className="h-3 w-3 text-gray-400" />;
      case 'read':
        return <CheckCheck className="h-3 w-3 text-blue-500" />;
      default:
        return null;
    }
  };

  const filteredChats = chats.filter(chat =>
    chat.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.vendorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeMessages = activeChat ? messages[activeChat] || [] : [];
  const activeChatInfo = chats.find(chat => chat.id === activeChat);

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* Chat List Sidebar */}
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Messages</h2>
            <Button size="sm" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              New Chat
            </Button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChat(chat.id)}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                activeChat === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>
                    {chat.vendorName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {chat.vendorName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatTime(chat.lastMessageTime)}
                    </p>
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-1">
                    Client: {chat.clientName}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">
                      {chat.lastMessage}
                    </p>
                    {chat.unreadCount > 0 && (
                      <Badge className="bg-blue-500 text-white text-xs">
                        {chat.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {activeChatInfo?.vendorName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {activeChatInfo?.vendorName}
                    </h3>
                    <p className="text-sm text-gray-600">
                      with {activeChatInfo?.clientName}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeMessages.map((msg, index) => {
                const isCurrentUser = msg.senderId === 'current_user';
                const showDate = index === 0 || 
                  formatDate(msg.timestamp) !== formatDate(activeMessages[index - 1].timestamp);

                return (
                  <div key={msg.id}>
                    {showDate && (
                      <div className="text-center my-4">
                        <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                          {formatDate(msg.timestamp)}
                        </span>
                      </div>
                    )}
                    
                    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md ${isCurrentUser ? 'order-2' : 'order-1'}`}>
                        {!isCurrentUser && (
                          <p className="text-xs text-gray-600 mb-1 px-3">
                            {msg.senderName}
                          </p>
                        )}
                        
                        <div className={`px-4 py-2 rounded-lg ${
                          isCurrentUser 
                            ? 'bg-blue-500 text-white' 
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          <p className="text-sm">{msg.content}</p>
                        </div>
                        
                        <div className={`flex items-center mt-1 space-x-1 ${
                          isCurrentUser ? 'justify-end' : 'justify-start'
                        }`}>
                          <span className="text-xs text-gray-500">
                            {formatTime(msg.timestamp)}
                          </span>
                          {isCurrentUser && getMessageStatusIcon(msg.status)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleFileUpload}
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
                
                <Button size="sm" variant="outline">
                  <ImageIcon className="h-4 w-4" />
                </Button>
                
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="pr-10"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2"
                  >
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>
                
                <Button onClick={sendMessage} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*,.pdf,.doc,.docx"
              onChange={(e) => {
                // Handle file upload
                console.log('File selected:', e.target.files?.[0]);
              }}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a conversation
              </h3>
              <p className="text-gray-600">
                Choose a chat from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSystem;