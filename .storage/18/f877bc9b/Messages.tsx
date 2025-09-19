import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { 
  Search, 
  Send, 
  Phone, 
  Video, 
  MoreVertical,
  Paperclip,
  Smile
} from 'lucide-react';

const Messages: React.FC = () => {
  const conversations = [
    {
      id: 1,
      name: 'Royal Palace Gardens',
      lastMessage: 'Thank you for your interest! We have availability for your wedding date.',
      time: '2 min ago',
      unread: 2,
      avatar: '/api/placeholder/40/40',
      online: true
    },
    {
      id: 2,
      name: 'Capture Moments Studio',
      lastMessage: 'I can provide a custom package for your photography needs.',
      time: '1 hour ago',
      unread: 0,
      avatar: '/api/placeholder/40/40',
      online: false
    },
    {
      id: 3,
      name: 'Spice Route Catering',
      lastMessage: 'Our menu includes both vegetarian and non-vegetarian options.',
      time: '3 hours ago',
      unread: 1,
      avatar: '/api/placeholder/40/40',
      online: true
    }
  ];

  const currentMessages = [
    {
      id: 1,
      sender: 'Royal Palace Gardens',
      message: 'Hello! Thank you for your interest in our venue.',
      time: '10:30 AM',
      isOwn: false
    },
    {
      id: 2,
      sender: 'You',
      message: 'Hi! I\'m looking for a venue for my wedding on December 15th. Do you have availability?',
      time: '10:32 AM',
      isOwn: true
    },
    {
      id: 3,
      sender: 'Royal Palace Gardens',
      message: 'Yes, we have availability for December 15th! Our venue can accommodate up to 500 guests. Would you like to schedule a visit?',
      time: '10:35 AM',
      isOwn: false
    },
    {
      id: 4,
      sender: 'You',
      message: 'That sounds perfect! What are your package options?',
      time: '10:37 AM',
      isOwn: true
    }
  ];

  return (
    <div className="h-[calc(100vh-120px)] flex gap-4">
      {/* Conversations List */}
      <Card className="w-1/3 flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle>Messages</CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-0">
          <div className="space-y-1">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="flex items-center gap-3 p-4 hover:bg-muted cursor-pointer border-b"
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={conversation.avatar} alt={conversation.name} />
                    <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {conversation.online && (
                    <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm truncate">{conversation.name}</h3>
                    <span className="text-xs text-muted-foreground">{conversation.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                </div>
                {conversation.unread > 0 && (
                  <Badge className="bg-pink-500 text-white">
                    {conversation.unread}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col">
        {/* Chat Header */}
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/api/placeholder/40/40" alt="Royal Palace Gardens" />
                <AvatarFallback>R</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">Royal Palace Gardens</h3>
                <p className="text-sm text-muted-foreground">Online now</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {currentMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isOwn
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'bg-muted'
                }`}
              >
                <p className="text-sm">{message.message}</p>
                <p className={`text-xs mt-1 ${message.isOwn ? 'text-pink-100' : 'text-muted-foreground'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </CardContent>

        {/* Message Input */}
        <div className="p-4 border-t">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Paperclip className="h-4 w-4" />
            </Button>
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Type a message..."
                className="w-full pl-4 pr-12 py-3 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
              <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 transform -translate-y-1/2">
                <Smile className="h-4 w-4" />
              </Button>
            </div>
            <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Messages;