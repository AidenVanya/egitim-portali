import React, { useState, useEffect, useMemo } from 'react';
import { LEVELS } from '../../data/wordBoxData';
import './WordBoxFlashcard.css';

export default function WordBoxFlashcard() {
  const [deckType, setDeckType] = useState('all');
  const [deck, setDeck] = useState([]);
  const [idx, setIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [learnedCount, setLearnedCount] = useState(
    parseInt(localStorage.getItem('wb_learned') || '0')
  );

  const myWords = useMemo(() => JSON.parse(localStorage.getItem('wb_my') || '[]'), []);

  useEffect(() => {
    let pool = [];
    if (deckType === 'custom') {
      pool = myWords.map(w => ({ w: w.en, t: w.tr, lv: 'custom', ex: w.ex }));
    } else if (deckType === 'all') {
      pool = Object.entries(LEVELS).flatMap(([lv, words]) => words.map(w => ({ ...w, lv })));
    } else {
      pool = (LEVELS[deckType] || []).map(w => ({ ...w, lv: deckType }));
    }
    pool.sort(() => Math.random() - 0.5);
    setDeck(pool);
    setIdx(0);
    setIsFlipped(false);
  }, [deckType, myWords]);

  const handleAnswer = (knew) => {
    setIsFlipped(false);
    setTimeout(() => {
      if (knew) {
        const newCount = learnedCount + 1;
        setLearnedCount(newCount);
        localStorage.setItem('wb_learned', newCount);
        setIdx(idx + 1);
      } else {
        // move to end of some random upcoming cards
        const newDeck = [...deck];
        const card = newDeck.splice(idx, 1)[0];
        const pos = Math.min(idx + 2 + Math.floor(Math.random() * 3), newDeck.length);
        newDeck.splice(pos, 0, card);
        setDeck(newDeck);
      }
    }, 200);
  };

  const isFinished = deck.length > 0 && idx >= deck.length;
  const currentCard = deck[idx];

  return (
    <div className="flashcard-section">
      <div className="controls">
        <select className="wb-select" value={deckType} onChange={e => setDeckType(e.target.value)}>
          <option value="all">Karışık (A1-C2)</option>
          <option value="a1">A1 - Başlangıç</option>
          <option value="a2">A2 - Temel</option>
          <option value="b1">B1 - Orta Öncesi</option>
          <option value="b2">B2 - Orta</option>
          <option value="c1">C1 - İleri</option>
          <option value="c2">C2 - Yetkin</option>
          <option value="custom">Kelimelerim</option>
        </select>
        <div className="learned-badge">Öğrenilen: {learnedCount}</div>
      </div>

      {!deck.length ? (
        <div style={{textAlign: 'center', color: 'var(--muted)', marginTop: '20px'}}>Kelime listesi boş.</div>
      ) : isFinished ? (
        <div className="fc-finished">
          <h2>🎉 Tebrikler!</h2>
          <p>Tüm kartları tamamladın.</p>
          <button className="wb-btn" onClick={() => setIdx(0)}>Yeniden Başla</button>
        </div>
      ) : (
        <div className="fc-container">
          <div className="fc-counter">{idx + 1} / {deck.length}</div>
          
          <div className={`fc-card ${isFlipped ? 'flipped' : ''}`} onClick={() => setIsFlipped(!isFlipped)}>
            <div className="fc-front">
              {currentCard.lv && currentCard.lv !== 'custom' && (
                <span className={`level-badge lv-${currentCard.lv}`}>
                  {currentCard.lv.toUpperCase()}
                </span>
              )}
              <h3>{currentCard.w}</h3>
              <p className="hint">Çevirisini görmek için tıkla</p>
            </div>
            <div className="fc-back">
              <h3>{currentCard.t}</h3>
              {currentCard.ex && <p className="fc-ex">"{currentCard.ex}"</p>}
            </div>
          </div>

          <div className="fc-actions">
            <button className="btn-wrong" onClick={() => handleAnswer(false)}>✕ Bilemedim</button>
            <button className="btn-correct" onClick={() => handleAnswer(true)}>✓ Bildim</button>
          </div>
        </div>
      )}
    </div>
  );
}
