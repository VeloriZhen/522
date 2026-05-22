import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TypingPracticeProps {
    target: string;
    onSuccess: () => void;
}

export const TypingPractice: React.FC<TypingPracticeProps> = ({ target, onSuccess }) => {
    const [input, setInput] = useState('');
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const checkResult = (e: React.FormEvent) => {
        e.preventDefault();
        if (input === target) {
            setStatus('success');
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#D4A373', '#7D6E5D', '#FAF7F2']
            });
            setTimeout(() => {
                onSuccess();
                setInput('');
                setStatus('idle');
            }, 1500);
        } else {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 1000);
        }
    };

    return (
        <div style={{ width: '100%', maxWidth: '500px', margin: '1rem auto' }}>
            <form onSubmit={checkResult} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="請輸入日文單字..."
                        style={{
                            width: '100%',
                            padding: '1rem 3rem 1rem 1rem',
                            borderRadius: 'var(--radius)',
                            border: `2px solid ${status === 'success' ? '#4CAF50' : status === 'error' ? '#F44336' : 'var(--border-color)'}`,
                            fontSize: '1.25rem',
                            textAlign: 'center',
                            backgroundColor: 'white',
                            transition: 'var(--transition)'
                        }}
                        autoFocus
                    />
                    <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }}>
                        {status === 'success' && <CheckCircle2 color="#4CAF50" />}
                        {status === 'error' && <XCircle color="#F44336" />}
                    </div>
                </div>
                <button
                    type="submit"
                    style={{
                        padding: '0.75rem',
                        background: 'var(--primary-color)',
                        color: 'white',
                        borderRadius: 'var(--radius)',
                        fontWeight: 'bold',
                        fontSize: '1rem'
                    }}
                >
                    確認答案
                </button>
            </form>
        </div>
    );
};
