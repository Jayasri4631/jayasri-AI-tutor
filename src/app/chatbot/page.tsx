'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar } from '@/components/ui/avatar';
import { SendHorizonal, Bot, User } from 'lucide-react';
import { subjectChat } from '@/ai/flows/subject-chat-flow';
import type { Message as GenkitMessage } from 'genkit';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

type ChatMessage = {
    id: string;
    role: 'user' | 'model';
    text: string;
};

export default function ChatbotPage() {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Start with the bot's greeting
    async function startConversation() {
        setIsLoading(true);
        const genkitHistory: GenkitMessage[] = [];
        try {
            const result = await subjectChat({ history: genkitHistory });
            const botMessage: ChatMessage = {
                id: `bot-initial-${Date.now()}`,
                role: 'model',
                text: result.response,
            };
            setHistory([botMessage]);
        } catch (error) {
            console.error('Failed to get initial response:', error);
            const errorMessage: ChatMessage = {
                id: `bot-error-initial-${Date.now()}`,
                role: 'model',
                text: 'Sorry, something went wrong. Please try again later.',
            };
            setHistory([errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }
    startConversation();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: message,
    };
    
    const newHistory = [...history, userMessage];
    setHistory(newHistory);
    setMessage('');
    setIsLoading(true);

    const genkitHistory: GenkitMessage[] = newHistory.map(m => ({
        role: m.role,
        content: [{text: m.text}]
    }));

    try {
      const result = await subjectChat({ history: genkitHistory });
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: result.response,
      };
      setHistory((prevHistory) => [...prevHistory, botMessage]);
    } catch (error) {
      console.error('Failed to get response:', error);
      const errorMessage: ChatMessage = {
        id: `bot-error-${Date.now()}`,
        role: 'model',
        text: 'Sorry, something went wrong. Please try again.',
      };
      setHistory((prevHistory) => [...prevHistory, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
       <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-primary flex items-center justify-center gap-3">
          <Bot className="h-10 w-10" /> AI Tutor Chat
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Ask questions, get explanations, and learn at your own pace. Start by telling me which subject you'd like to discuss.
        </p>
      </header>
      <Card className="w-full max-w-3xl mx-auto h-[60vh] flex flex-col">
        <CardContent className="flex-1 overflow-hidden p-0">
          <ScrollArea className="h-full p-6">
            <div className="space-y-6">
              {history.map((chat) => (
                <div
                  key={chat.id}
                  className={cn(
                    'flex items-start gap-3',
                    chat.role === 'user' ? 'justify-end' : ''
                  )}
                >
                  {chat.role === 'model' && (
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex-shrink-0 items-center justify-center flex">
                      <Bot className="h-5 w-5"/>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-md p-3 rounded-lg',
                      chat.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary'
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{chat.text}</p>
                  </div>
                  {chat.role === 'user' && (
                    <Avatar className="h-8 w-8 bg-secondary flex-shrink-0 items-center justify-center flex">
                        <User className="h-5 w-5"/>
                    </Avatar>
                  )}
                </div>
              ))}
               {isLoading && history.length === 0 && (
                 <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex-shrink-0 items-center justify-center flex">
                      <Bot className="h-5 w-5" />
                    </Avatar>
                    <div className="max-w-md p-3 rounded-lg bg-secondary space-y-2">
                       <Skeleton className="h-4 w-[250px]" />
                    </div>
                  </div>
               )}
               {isLoading && history.length > 0 && (
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex-shrink-0 items-center justify-center flex">
                    <Bot className="h-5 w-5" />
                  </Avatar>
                  <div className="max-w-md p-3 rounded-lg bg-secondary space-y-2">
                     <Skeleton className="h-4 w-[250px]" />
                     <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t p-4">
          <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              autoComplete="off"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <SendHorizonal className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
