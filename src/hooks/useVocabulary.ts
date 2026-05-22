import { useState, useEffect } from 'react';
import { Vocabulary, initialVocabulary } from '../data/vocabulary';

export const useVocabulary = () => {
    const [vocabList, setVocabList] = useState<Vocabulary[]>(() => {
        const saved = localStorage.getItem('ja_vocab_list');
        return saved ? JSON.parse(saved) : initialVocabulary;
    });

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        localStorage.setItem('ja_vocab_list', JSON.stringify(vocabList));
    }, [vocabList]);

    const currentWord = vocabList[currentIndex];

    const nextWord = () => {
        setCurrentIndex((prev) => (prev + 1) % vocabList.length);
    };

    const prevWord = () => {
        setCurrentIndex((prev) => (prev - 1 + vocabList.length) % vocabList.length);
    };

    const importWords = (newWords: Vocabulary[]) => {
        setVocabList((prev) => [...prev, ...newWords]);
    };

    return {
        vocabList,
        currentWord,
        currentIndex,
        nextWord,
        prevWord,
        importWords,
        total: vocabList.length
    };
};
