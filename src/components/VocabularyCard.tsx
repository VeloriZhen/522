import React from 'react';
import { Volume2, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { Vocabulary } from '../data/vocabulary';
import { motion, AnimatePresence } from 'framer-motion';

interface VocabularyCardProps {
    vocabulary: Vocabulary;
    onSpeak: (text: string) => void;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({ vocabulary, onSpeak }) => {
    return (
        <motion.div
            key={vocabulary.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="vocabulary-card glass"
            style={{
                padding: '2rem',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow)',
                width: '100%',
                maxWidth: '500px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {vocabulary.image && (
                <div style={{ width: '100%', height: '200px', overflow: 'hidden', borderRadius: '8px' }}>
                    <img src={vocabulary.image} alt={vocabulary.word} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <span style={{
                        fontSize: '0.875rem',
                        color: 'var(--primary-color)',
                        background: 'var(--accent-color)',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        marginBottom: '0.5rem',
                        display: 'inline-block'
                    }}>
                        {vocabulary.level || 'Daily'}
                    </span>
                    <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{vocabulary.reading}</p>
                    <h1 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-main)' }}>{vocabulary.word}</h1>
                </div>
                <button
                    onClick={() => onSpeak(vocabulary.word)}
                    style={{
                        padding: '10px',
                        borderRadius: '50%',
                        background: 'var(--bg-color)',
                        color: 'var(--primary-color)'
                    }}
                    title="發音"
                >
                    <Volume2 size={24} />
                </button>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
                    {vocabulary.meaning}
                </h3>
                <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '8px' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{vocabulary.exampleReading}</p>
                    <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{vocabulary.example}</p>
                    <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>{vocabulary.exampleMeaning}</p>
                </div>
            </div>
        </motion.div>
    );
};
