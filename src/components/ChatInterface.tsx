import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot } from 'lucide-react';
import { Vocabulary } from '../data/vocabulary';
import { motion } from 'framer-motion';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

interface ChatInterfaceProps {
    currentWord: Vocabulary;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ currentWord }) => {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: `你好！今天我們來學習「${currentWord.word}」。`, sender: 'bot' },
        { id: '2', text: `它的意思是「${currentWord.meaning}」，讀音是「${currentWord.reading}」。`, sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simple bot logic
        setTimeout(() => {
            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: `這是一個好問題！關於「${currentWord.word}」，你可以試著造句看看。比如：${currentWord.example}`,
                sender: 'bot'
            };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '400px',
            background: 'white',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden'
        }}>
            <div
                ref={scrollRef}
                style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
                {messages.map(msg => (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={msg.id}
                        style={{
                            display: 'flex',
                            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            alignItems: 'flex-start',
                            gap: '0.5rem'
                        }}
                    >
                        {msg.sender === 'bot' && <div style={{ background: 'var(--secondary-color)', padding: '6px', borderRadius: '50%', color: 'white' }}><Bot size={16} /></div>}
                        <div style={{
                            maxWidth: '80%',
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            backgroundColor: msg.sender === 'user' ? 'var(--primary-color)' : '#f0f0f0',
                            color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                            fontSize: '0.9rem'
                        }}>
                            {msg.text}
                        </div>
                        {msg.sender === 'user' && <div style={{ background: 'var(--primary-color)', padding: '6px', borderRadius: '50%', color: 'white' }}><User size={16} /></div>}
                    </motion.div>
                ))}
            </div>
            <form onSubmit={handleSend} style={{ display: 'flex', padding: '1rem', borderTop: '1px solid var(--border-color)', gap: '0.5rem' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="詢問有關這個單字的問題..."
                    style={{ flex: 1, padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid var(--border-color)' }}
                />
                <button type="submit" style={{ color: 'var(--primary-color)' }}><Send size={24} /></button>
            </form>
        </div>
    );
};
