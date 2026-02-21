'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Leaf, Send, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface Message {
  id: number;
  sender: 'user' | 'farmer';
  content: string;
  timestamp: string;
}

interface Conversation {
  id: number;
  farmerName: string;
  farmerImage: string;
  lastMessage: string;
  unread: boolean;
  messages: Message[];
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: 1,
      farmerName: 'Emma Wilson',
      farmerImage: '🥬',
      lastMessage: 'Your order will arrive tomorrow!',
      unread: false,
      messages: [
        { id: 1, sender: 'user', content: 'When can I expect my tomatoes?', timestamp: '2:30 PM' },
        { id: 2, sender: 'farmer', content: 'Your order will arrive tomorrow!', timestamp: '2:35 PM' },
      ],
    },
    {
      id: 2,
      farmerName: 'James Chen',
      farmerImage: '🍎',
      lastMessage: 'Thanks for your order!',
      unread: true,
      messages: [
        { id: 1, sender: 'farmer', content: 'Thanks for your order!', timestamp: '10:15 AM' },
      ],
    },
  ]);

  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [
            ...conv.messages,
            {
              id: conv.messages.length + 1,
              sender: 'user' as const,
              content: newMessage,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ],
          lastMessage: newMessage,
          unread: false,
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setSelectedConversation(updatedConversations.find(c => c.id === selectedConversation.id)!);
    setNewMessage('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
          </Link>
          <Button variant="outline" onClick={() => {
            localStorage.removeItem('fieldtofork_user');
            window.location.href = '/';
          }}>
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold text-foreground flex items-center gap-2">
            <MessageCircle className="w-8 h-8" />
            Messages
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96 lg:h-screen lg:max-h-96">
          {/* Conversation List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="border border-border/50 h-full overflow-y-auto">
              <div className="space-y-1 p-4">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      selectedConversation.id === conv.id
                        ? 'bg-primary/10 border border-primary/30'
                        : 'hover:bg-muted/50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{conv.farmerImage}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <p className="font-medium text-foreground">{conv.farmerName}</p>
                          {conv.unread && (
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">{conv.lastMessage}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Chat Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="border border-border/50 h-full flex flex-col overflow-hidden">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center gap-3">
                <div className="text-3xl">{selectedConversation.farmerImage}</div>
                <div>
                  <h2 className="font-display font-bold text-foreground">{selectedConversation.farmerName}</h2>
                  <p className="text-xs text-muted-foreground">Farmer • FieldToFork</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {selectedConversation.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender === 'user'
                          ? 'bg-primary text-white rounded-br-none'
                          : 'bg-muted text-foreground rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'user' ? 'text-white/70' : 'text-muted-foreground'
                      }`}>
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border flex gap-2">
                <Input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-primary hover:bg-primary/90 gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
