import React, { useState, useRef, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { Send, Bot, User, Loader2 } from 'lucide-react';

const ChatBot = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I am your AI Communication Coach. You can ask me about grammar, interview prep, or general English practice.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const data = await aiService.chatWithCoach(userMessage.content);
            setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto glass-panel rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] overflow-hidden">
            {/* Header */}
            <div className="bg-primary/20 border-b border-primary/30 backdrop-blur-md p-4 flex items-center gap-4 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                <div className="bg-white/10 p-2 rounded-xl relative border border-white/20 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                    <Bot className="text-white w-6 h-6" />
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-background rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                </div>
                <div>
                    <h3 className="font-bold text-lg text-white tracking-wide">AI Communication Coach</h3>
                    <p className="text-xs text-indigo-300 font-medium tracking-wider uppercase">Online | Grammar & Interview Expert</p>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto chat-scroll flex flex-col gap-5 relative z-10">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${msg.role === 'user' ? 'bg-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)] text-white' : 'bg-primary shadow-[0_0_15px_rgba(99,102,241,0.4)] text-white'}`}>
                                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>
                            <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-fuchsia-600/90 text-white rounded-br-sm border border-fuchsia-400/50 shadow-[0_4px_15px_rgba(217,70,239,0.2)]' : 'bg-white/10 backdrop-blur-md border border-white/20 text-gray-100 rounded-bl-sm shadow-[0_4px_15px_rgba(0,0,0,0.1)]'}`}>
                                <p className="text-sm whitespace-pre-wrap leading-relaxed tracking-wide">{msg.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="flex gap-3 max-w-[80%]">
                            <div className="shrink-0 w-8 h-8 rounded-full bg-primary/80 border border-primary/50 text-white flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                                <Bot size={16} />
                            </div>
                            <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl rounded-bl-sm flex items-center gap-3">
                                <Loader2 size={18} className="animate-spin text-primary" />
                                <span className="text-sm text-gray-400 animate-pulse">Coach is thinking...</span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-black/20 backdrop-blur-lg border-t border-white/10 relative z-20">
                <form onSubmit={handleSend} className="flex gap-2 relative group">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message here..."
                        disabled={loading}
                        className="flex-1 pl-5 pr-14 py-3.5 glass-input rounded-full outline-none transition-all text-sm placeholder-gray-500"
                    />
                    <button 
                        type="submit" 
                        disabled={loading || !input.trim()}
                        className="absolute right-1 top-1 bottom-1 w-11 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primaryHover disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] disabled:shadow-none"
                    >
                        <Send size={18} className="translate-x-0.5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatBot;
