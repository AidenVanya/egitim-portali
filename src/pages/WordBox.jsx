import React, { useState } from 'react';
import './WordBox.css';
import WordBoxFlashcard from '../components/WordBox/WordBoxFlashcard';
import WordBoxQuiz from '../components/WordBox/WordBoxQuiz';
import WordBoxGrammar from '../components/WordBox/WordBoxGrammar';
import WordBoxSentence from '../components/WordBox/WordBoxSentence';
import WordBoxMyWords from '../components/WordBox/WordBoxMyWords';

export default function WordBox() {
  const [activeTab, setActiveTab] = useState('flashcard');

  return (
    <div className="wordbox-container">
      <header className="wb-header">
        <h1>Word<span>Box</span></h1>
        <p>İngilizce Kelime ve Gramer Öğrenme Platformu</p>
      </header>

      <nav className="wb-nav">
        <button className={activeTab === 'flashcard' ? 'active' : ''} onClick={() => setActiveTab('flashcard')}>Öğren</button>
        <button className={activeTab === 'quiz' ? 'active' : ''} onClick={() => setActiveTab('quiz')}>Quiz</button>
        <button className={activeTab === 'sentence' ? 'active' : ''} onClick={() => setActiveTab('sentence')}>Cümle Kur</button>
        <button className={activeTab === 'grammar' ? 'active' : ''} onClick={() => setActiveTab('grammar')}>Gramer</button>
        <button className={activeTab === 'mywords' ? 'active' : ''} onClick={() => setActiveTab('mywords')}>Kelimelerim</button>
      </nav>

      <div className="wb-content">
        {activeTab === 'flashcard' && <WordBoxFlashcard />}
        {activeTab === 'quiz' && <WordBoxQuiz />}
        {activeTab === 'sentence' && <WordBoxSentence />}
        {activeTab === 'grammar' && <WordBoxGrammar />}
        {activeTab === 'mywords' && <WordBoxMyWords />}
      </div>
    </div>
  );
}
