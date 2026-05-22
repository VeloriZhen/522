import React, { useState } from 'react';
import {
    BookOpen,
    Keyboard,
    PenTool,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    PlusCircle,
    Settings
} from 'lucide-react';
import { useVocabulary } from './hooks/useVocabulary';
import { VocabularyCard } from './components/VocabularyCard';
import { TypingPractice } from './components/Practice/TypingPractice';
import { HandwritingCanvas } from './components/Practice/HandwritingCanvas';
import { ChatInterface } from './components/ChatInterface';
import { motion, AnimatePresence } from 'framer-motion';

type Mode = 'card' | 'typing' | 'handwriting' | 'chat';

function App() {
    const {
        currentWord,
        nextWord,
        prevWord,
        currentIndex,
        total,
        importWords
    } = useVocabulary();

    const [mode, setMode] = useState<Mode>('card');
    const [showImport, setShowImport] = useState(false);
    const [importText, setImportText] = useState('');

    const speak = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
        window.speechSynthesis.speak(utterance);
    };

    const handleImport = () => {
        try {
            const data = JSON.parse(importText);
            const words = Array.isArray(data) ? data : [data];
            importWords(words);
            setShowImport(false);
            setImportText('');
            alert('匯入成功！');
        } catch (e) {
            alert('匯入失敗，請檢查 JSON 格式。');
        }
    };

    return (
        <div className="container fade-in">
            {/* Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', color: 'var(--primary-color)' }}>和風。互動學習</h1>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Interactive Japanese Learning</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => setShowImport(true)}
                        className="glass"
                        style={{ padding: '0.5rem', borderRadius: '50%', color: 'var(--primary-color)' }}
                    >
                        <PlusCircle size={20} />
                    </button>
                </div>
            </header>

            {/* Persistence Progress Bar */}
            <div style={{
                width: '100%',
                height: '4px',
                background: 'var(--border-color)',
                borderRadius: '2px',
                marginBottom: '2rem',
                overflow: 'hidden'
            }}>
                <div style={{
                    width: `${((currentIndex + 1) / total) * 100}%`,
                    height: '100%',
                    background: 'var(--secondary-color)',
                    transition: 'width 0.3s ease'
                }} />
            </div>

            {/* Mode Switcher */}
            <nav style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem',
                marginBottom: '2rem',
                flexWrap: 'wrap'
            }}>
                {[
                    { id: 'card', icon: BookOpen, label: '單字卡' },
                    { id: 'typing', icon: Keyboard, label: '練打字' },
                    { id: 'handwriting', icon: PenTool, label: '練手寫' },
                    { id: 'chat', icon: MessageSquare, label: '小助手' },
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setMode(item.id as Mode)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1.25rem',
                            borderRadius: '20px',
                            backgroundColor: mode === item.id ? 'var(--primary-color)' : 'white',
                            color: mode === item.id ? 'white' : 'var(--text-main)',
                            boxShadow: mode === item.id ? 'var(--shadow)' : 'none',
                            border: '1px solid var(--border-color)'
                        }}
                    >
                        <item.icon size={18} />
                        <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Main Content Area */}
            <main style={{ minHeight: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <AnimatePresence mode="wait">
                    {mode === 'card' && (
                        <VocabularyCard vocabulary={currentWord} onSpeak={speak} key="card" />
                    )}
                    {mode === 'typing' && (
                        <div key="typing" style={{ width: '100%' }}>
                            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h2 style={{ fontSize: '2rem' }}>{currentWord.reading}</h2>
                                <p style={{ color: 'var(--text-muted)' }}>{currentWord.meaning}</p>
                            </div>
                            <TypingPractice target={currentWord.word} onSuccess={nextWord} />
                        </div>
                    )}
                    {mode === 'handwriting' && (
                        <div key="handwriting">
                            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                <p style={{ color: 'var(--text-muted)' }}>請在下方格中練習書寫：</p>
                                <h2 style={{ fontSize: '2.5rem' }}>{currentWord.word}</h2>
                            </div>
                            <HandwritingCanvas backgroundText={currentWord.word} />
                        </div>
                    )}
                    {mode === 'chat' && (
                        <div key="chat" style={{ width: '100%', maxWidth: '600px' }}>
                            <ChatInterface currentWord={currentWord} />
                        </div>
                    )}
                </AnimatePresence>
            </main>

            {/* Navigation Buttons */}
            <footer style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '2rem',
                marginTop: '2rem',
                paddingBottom: '3rem'
            }}>
                <button
                    onClick={prevWord}
                    style={{
                        padding: '1rem',
                        borderRadius: '50%',
                        background: 'white',
                        border: '1px solid var(--border-color)',
                        color: 'var(--primary-color)'
                    }}
                >
                    <ChevronLeft size={24} />
                </button>

                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                    {currentIndex + 1} / {total}
                </span>

                <button
                    onClick={nextWord}
                    style={{
                        padding: '1rem',
                        borderRadius: '50%',
                        background: 'white',
                        border: '1px solid var(--border-color)',
                        color: 'var(--primary-color)'
                    }}
                >
                    <ChevronRight size={24} />
                </button>
            </footer>

            {/* Import Modal */}
            {showImport && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '1rem'
                }}>
                    <div className="glass" style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: 'var(--radius)',
                        width: '100%',
                        maxWidth: '500px'
                    }}>
                        <h3>匯入自定義單字</h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                            請輸入 JSON 格式 (例如: {"{"} "id": "99", "word": "...", "reading": "...", "meaning": "..." {"}"})
                        </p>
                        <textarea
                            value={importText}
                            onChange={(e) => setImportText(e.target.value)}
                            style={{ width: '100%', height: '200px', margin: '1rem 0', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                            placeholder='[{"id": "c1", "word": "車", "reading": "くるま", "meaning": "汽車", "category": "Custom"}]'
                        />
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => setShowImport(false)}>取消</button>
                            <button
                                onClick={handleImport}
                                style={{ background: 'var(--primary-color)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '8px' }}
                            >
                                確認匯入
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
