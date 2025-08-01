import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { Bot, User, Send, Mic, Loader2 } from "lucide-react";
import type { ChatMessage } from "@shared/schema";

interface ChatbotInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ChatbotInterface({ isOpen, onClose }: ChatbotInterfaceProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add welcome message with sample questions
      const welcomeContent = language === 'hi' 
        ? "नमस्ते! मैं आपका कृषि सहायक हूँ। आप मुझसे फसलों, मिट्टी, मौसम, उर्वरकों और कीट नियंत्रण के बारे में पूछ सकते हैं।\n\nकुछ उदाहरण प्रश्न:\n• कौन सी फसल उगाऊं?\n• मिट्टी की जांच कैसे करें?\n• मानसून की तैयारी कैसे करें?"
        : language === 'mr' 
        ? "नमस्कार! मी तुमचा शेती सहाय्यक आहे. तुम्ही मला पिके, माती, हवामान, खतं आणि कीड नियंत्रणाबद्दल विचारू शकता.\n\nकाही उदाहरण प्रश्न:\n• कोणते पीक लावावे?\n• मातीची तपासणी कशी करावी?\n• पावसाळ्याची तयारी कशी करावी?"
        : "Hello! I'm your farming assistant. Ask me about crops, soil, weather, fertilizers, and pest control.\n\nSample questions:\n• What crop should I grow?\n• How to test soil health?\n• Best practices for monsoon?";
        
      const welcomeMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'ai',
        content: welcomeContent,
        timestamp: new Date(),
        language
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, language]);

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest('POST', '/api/chat', {
        message,
        language,
        history: messages.slice(-5) // Send last 5 messages for context
      });
      return response.json();
    },
    onSuccess: (response) => {
      setIsTyping(false);
      const aiMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'ai',
        content: response.message,
        timestamp: new Date(),
        language
      };
      setMessages(prev => [...prev, aiMessage]);
    },
    onError: (error) => {
      setIsTyping(false);
      // Add fallback AI message instead of showing error
      const fallbackMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'ai',
        content: language === 'hi' 
          ? "मुझे अभी अपने ज्ञान आधार से जुड़ने में समस्या हो रही है। कृपया अपना प्रश्न दोबारा पूछें।"
          : language === 'mr' 
          ? "मला सध्या माझ्या ज्ञान आधाराशी जोडण्यात समस्या येत आहे. कृपया तुमचा प्रश्न पुन्हा विचारा."
          : "I'm having trouble connecting right now. As your farming assistant, I can still help with basic questions about crops, soil, weather, and farming practices. What would you like to know?",
        timestamp: new Date(),
        language
      };
      setMessages(prev => [...prev, fallbackMessage]);
    },
  });

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    chatMutation.mutate(input.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickQuestions = [
    "Best fertilizer for wheat?",
    "गहूं के लिए सबसे अच्छा खाद?",
    "Pest control methods",
    "Market prices today",
    "Weather forecast"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <Card className="w-full max-w-5xl h-[85vh] flex flex-col glass-effect shadow-green-lg border-2 border-green-200/30 rounded-3xl overflow-hidden">
        {/* Enhanced Chat Header with farmer background */}
        <div className="relative">
          <div className="absolute inset-0 farmer-bg-2 opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-green-700/95 to-green-600/95" />
          <CardHeader className="relative z-10 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                  <Bot className="text-white h-7 w-7" />
                </div>
                <div>
                  <CardTitle className="text-white font-bold text-xl">Farm AI Assistant</CardTitle>
                  <p className="text-green-100 text-sm flex items-center">
                    <span className="w-2 h-2 bg-green-300 rounded-full mr-2 animate-pulse"></span>
                    Online • Responds in English, Hindi, Marathi
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onClose}
                className="text-white hover:bg-white/20 hover:scale-110 transition-all duration-200 rounded-xl h-12 w-12 p-0 text-2xl font-bold"
              >
                ×
              </Button>
            </div>
          </CardHeader>
        </div>

        {/* Enhanced Chat Messages */}
        <CardContent className="flex-1 p-8 overflow-y-auto space-y-6 bg-gradient-to-b from-white/95 to-green-50/90">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg ${
                message.type === 'ai' 
                  ? 'bg-green-gradient text-white' 
                  : 'bg-grey-gradient text-grey-800'
              }`}>
                {message.type === 'ai' ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
              </div>
              
              <div className={`max-w-xl rounded-2xl p-6 shadow-md backdrop-blur-sm ${
                message.type === 'ai'
                  ? 'bg-white/90 border border-green-200/50 rounded-tl-sm'
                  : 'bg-green-gradient text-white rounded-tr-sm shadow-green'
              }`}>
                <p className="whitespace-pre-line">{message.content}</p>
                <p className={`text-xs mt-2 ${
                  message.type === 'ai' ? 'text-grey-500' : 'text-green-100'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary-green rounded-full flex items-center justify-center">
                <Bot className="text-white h-4 w-4" />
              </div>
              <div className="bg-white border border-grey-200 rounded-2xl rounded-tl-sm p-4">
                <div className="flex space-x-1">
                  <Loader2 className="h-4 w-4 animate-spin text-grey-400" />
                  <span className="text-grey-600 text-sm">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </CardContent>

        {/* Chat Input */}
        <div className="p-6 border-t border-grey-200 bg-white rounded-b-lg">
          <div className="flex space-x-4 mb-4">
            <div className="flex-1 relative">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('chat.placeholder', language)}
                className="pr-12 focus:ring-primary-green focus:border-transparent"
                disabled={chatMutation.isPending}
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-grey-400 hover:text-primary-green"
              >
                <Mic className="h-4 w-4" />
              </Button>
            </div>
            <Button
              onClick={sendMessage}
              disabled={!input.trim() || chatMutation.isPending}
              className="bg-primary-green hover:bg-green-600 text-white"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Quick Questions */}
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, index) => (
              <Badge
                key={index}
                variant="outline"
                className="cursor-pointer bg-green-100 text-primary-green border-primary-green hover:bg-green-200 transition-colors"
                onClick={() => setInput(question)}
              >
                {question}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
