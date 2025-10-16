'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getChatbotResponse } from '@/ai/flows/chatbot';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from './ui/avatar';
import { MarkdownRenderer } from './markdown-renderer';

type Message = {
    role: 'user' | 'model';
    content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => setIsOpen(prev => !prev);
  
  useEffect(() => {
    if (isOpen && messages.length === 0) {
        setMessages([{ role: 'model', content: 'Halo! Saya asisten AI omniDoc5. Ada yang bisa saya bantu?' }]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const result = await getChatbotResponse({
            history: messages,
            query: input,
        });
        const modelMessage: Message = { role: 'model', content: result.response };
        setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
        console.error('Chatbot error:', error);
        const errorMessage: Message = { role: 'model', content: 'Maaf, terjadi kesalahan. Silakan coba lagi.' };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };
  
  if (!isOpen) {
    return (
        <Button 
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
            onClick={toggleOpen}
        >
            <Bot className="h-7 w-7" />
        </Button>
    )
  }

  return (
    <Card className="fixed bottom-6 right-6 w-full max-w-sm h-[600px] flex flex-col shadow-2xl z-50">
        <CardHeader className='flex-row items-center justify-between'>
            <div className='flex items-center gap-3'>
                 <div className="relative">
                    <Avatar className="w-10 h-10 border-2 border-primary">
                      <AvatarFallback className="bg-primary/20">
                          <Bot className="w-5 h-5 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-card" />
                 </div>
                 <div>
                    <CardTitle className="text-base">Asisten AI omniDoc5</CardTitle>
                    <p className='text-xs text-muted-foreground'>Online</p>
                 </div>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleOpen}>
                <X className="h-5 w-5" />
            </Button>
        </CardHeader>
        <CardContent className='flex-1 flex flex-col p-0'>
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef as any}>
                <div className="space-y-4">
                    {messages.map((message, index) => (
                        <div key={index} className={cn('flex items-end gap-2', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                             {message.role === 'model' && (
                                 <Avatar className='w-7 h-7'>
                                     <AvatarFallback className='bg-muted'>
                                         <Bot className='w-4 h-4 text-muted-foreground' />
                                     </AvatarFallback>
                                 </Avatar>
                             )}
                            <div className={cn(
                                'max-w-[80%] rounded-lg px-3 py-2 text-sm', 
                                message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                            )}>
                               <MarkdownRenderer content={message.content} />
                            </div>
                             {message.role === 'user' && (
                                 <Avatar className='w-7 h-7'>
                                     <AvatarFallback className='bg-primary/20 text-primary font-semibold'>U</AvatarFallback>
                                 </Avatar>
                             )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-end gap-2 justify-start">
                             <Avatar className='w-7 h-7'>
                                <AvatarFallback className='bg-muted'>
                                    <Bot className='w-4 h-4 text-muted-foreground' />
                                </AvatarFallback>
                            </Avatar>
                            <div className="bg-muted rounded-lg px-3 py-2">
                                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>
             <div className="p-4 border-t">
                <div className="relative">
                    <Input 
                        placeholder="Ketik pesan Anda..." 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        disabled={isLoading}
                    />
                    <Button 
                        size="icon" 
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
  );
}
