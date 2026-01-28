'use client';

import { useState } from 'react';
import { conversations as allConversations } from '@/lib/data';
import type { Conversation, Message } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { SendHorizonal } from 'lucide-react';

export default function MessagingPage() {
  const [conversations, setConversations] = useState<Conversation[]>(allConversations);
  const [selectedConversation, setSelectedConversation] = useState<Conversation>(conversations[0]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatarUrl: 'https://picsum.photos/seed/user/40/40',
    };

    const updatedConversation: Conversation = {
      ...selectedConversation,
      messages: [...selectedConversation.messages, message],
      lastMessage: newMessage,
    };

    setSelectedConversation(updatedConversation);

    setConversations(
      conversations.map((conv) =>
        conv.id === updatedConversation.id ? updatedConversation : conv
      )
    );
    setNewMessage('');
  };
  
  const getInitials = (name: string) => {
    return name.split(' ').map((n) => n[0]).join('');
  };

  return (
    <div className="container mx-auto px-4 py-8 h-[calc(100vh-12rem)]">
      <Card className="h-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
        <div className="col-span-1 border-r flex flex-col">
          <CardHeader className="p-4 border-b">
            <h2 className="text-xl font-bold font-headline">Conversations</h2>
          </CardHeader>
          <ScrollArea className="flex-1">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={cn(
                  'flex items-center gap-4 p-4 cursor-pointer hover:bg-secondary',
                  selectedConversation.id === conv.id && 'bg-secondary'
                )}
                onClick={() => setSelectedConversation(conv)}
              >
                <Avatar>
                  <AvatarImage src={conv.tutorAvatarUrl} />
                  <AvatarFallback>{getInitials(conv.tutorName)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold truncate">{conv.tutorName}</p>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
              </div>
            ))}
          </ScrollArea>
        </div>

        <div className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
          <CardHeader className="p-4 border-b flex flex-row items-center gap-4">
            <Avatar>
              <AvatarImage src={selectedConversation.tutorAvatarUrl} />
              <AvatarFallback>{getInitials(selectedConversation.tutorName)}</AvatarFallback>
            </Avatar>
            <h3 className="text-lg font-semibold">{selectedConversation.tutorName}</h3>
          </CardHeader>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {selectedConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-end gap-3',
                    message.sender === 'user' && 'justify-end'
                  )}
                >
                  {message.sender === 'tutor' && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.avatarUrl} />
                       <AvatarFallback>{getInitials(selectedConversation.tutorName)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-xs md:max-w-md p-3 rounded-lg',
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary'
                    )}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1 text-right">{message.timestamp}</p>
                  </div>
                   {message.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.avatarUrl} />
                       <AvatarFallback>ME</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <CardFooter className="p-4 border-t">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex w-full items-center space-x-2"
            >
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                autoComplete="off"
              />
              <Button type="submit" size="icon">
                <SendHorizonal className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </div>
      </Card>
    </div>
  );
}
