import React, { useState, useEffect } from 'react';
import { LEVELS } from '../../data/wordBoxData';
import './WordBoxQuiz.css';

export default function WordBoxQuiz() {
  const [deckType, setDeckType] = useState('all');
  const [pool, setPool] = useState([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);

  const [currentQ, setCurrentQ] = useState(null);
  const [options, setOptions] = useState([]);
  const [isEnToTr, setIsEnToTr] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    let newPool = [];
    if (deckType === 'custom') {
      const myWords = JSON.parse(localStorage.getItem('wb_my') || '[]');
      newPool = myWords.map(w => ({ w: w.en, t: w.tr, lv: 'custom', ex: w.ex }));
    } else if (deckType === 'all') {
      newPool = Object.entries(LEVELS).flatMap(([lv, words]) => words.map(w => ({ ...w, lv })));
    } else {
      newPool = (LEVELS[deckType] || []).map(w => ({ ...w, lv: deckType }));
    }
    newPool.sort(() => Math.random() - 0.5);
    setPool(newPool);
    setIdx(0);
    setScore(0);
    setWrong(0);
  }, [deckType]);

  useEffect(() => {
    if (idx < pool.length) {
      generateQuestion(idx, pool);
    }
  }, [idx, pool]);

  const generateQuestion = (currentIndex, currentPool) => {
    const correct = currentPool[currentIndex];
    
    // Pick 3 random distractors
    const allWords = Object.entries(LEVELS).flatMap(([lv, words]) => words.map(w => ({ ...w, lv })));
    const others = [];
    while (others.length < 3) {
      const rand = allWords[Math.floor(Math.random() * allWords.length)];
      if (rand.w !== correct.w && !others.find(o => o.w === rand.w)) {
        others.push(rand);
      }
    }
    
    const opts = [...others, correct].sort(() => Math.random() - 0.5);
    
    setCurrentQ(correct);
    setOptions(opts);
    setIsEnToTr(Math.random() > 0.4);
    setFeedback(null);
    setAnswered(false);
  };

  const handleAnswer = (selectedOpt) => {
    if (answered) return;
    setAnswered(true);

    const isRight = selectedOpt.w === currentQ.w;
    if (isRight) {
      setScore(s => s + 1);
      setFeedback({ type: 'success', text: currentQ.ex ? `"${currentQ.ex}"` : '✓ Doğru!' });
    } else {
      setWrong(w => w + 1);
      const correctAnswer = isEnToTr ? currentQ.t : currentQ.w;
      setFeedback({ 
        type: 'error', 
        text: `Doğrusu: ${correctAnswer} ${currentQ.ex ? `— "${currentQ.ex}"` : ''}` 
      });
    }
  };

  const isFinished = pool.length > 0 && idx >= pool.length;

  return (
    <div className="wb-quiz">
      <div className="quiz-header">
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
        <div className="quiz-stats">
          <span className="stat-correct">{score} Doğru</span>
          <span className="stat-wrong">{wrong} Yanlış</span>
          <span className="stat-left">Kalan: {Math.max(0, pool.length - idx)}</span>
        </div>
      </div>

      {!pool.length ? (
        <div style={{textAlign: 'center', color: 'var(--muted)', marginTop: '20px'}}>Bu seviyede kelime yok.</div>
      ) : isFinished ? (
        <div className="quiz-finished">
          <h2>Sonuç</h2>
          <div className="quiz-score-pct">
            {Math.round((score / (score + wrong)) * 100)}%
          </div>
          <p>{score} doğru, {wrong} yanlış</p>
          <button className="wb-btn" onClick={() => setIdx(0)}>Yeniden Başla</button>
        </div>
      ) : currentQ && (
        <div className="quiz-card">
          <div className="quiz-type">
            {isEnToTr ? 'İngilizce → Türkçe' : 'Türkçe → İngilizce'}
            {currentQ.lv && currentQ.lv !== 'custom' && (
               <span className={`level-badge lv-${currentQ.lv}`} style={{marginLeft: '8px'}}>
                 {currentQ.lv.toUpperCase()}
               </span>
            )}
          </div>
          <div className="quiz-q">
            {isEnToTr ? currentQ.w : currentQ.t}
          </div>
          
          <div className="quiz-opts">
            {options.map((opt, i) => {
              let optClass = "quiz-opt";
              if (answered) {
                const isThisOptCorrect = opt.w === currentQ.w;
                if (isThisOptCorrect) optClass += " correct";
                else if (feedback?.type === 'error' && !isThisOptCorrect) optClass += " disabled";
              }
              
              return (
                <button 
                  key={i} 
                  className={optClass} 
                  onClick={() => handleAnswer(opt)}
                  disabled={answered}
                >
                  {isEnToTr ? opt.t : opt.w}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div className={`quiz-feedback ${feedback.type === 'success' ? 'ok' : 'bad'}`}>
              {feedback.text}
            </div>
          )}

          {answered && (
            <button className="wb-btn next-btn" onClick={() => setIdx(idx + 1)}>Sonraki Soru ➔</button>
          )}
        </div>
      )}
    </div>
  );
}
