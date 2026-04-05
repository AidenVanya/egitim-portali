import React, { useState, useEffect } from 'react';
import { SB } from '../../data/wordBoxData';
import './WordBoxSentence.css';

export default function WordBoxSentence() {
  const [tense, setTense] = useState('present');
  const [type, setType] = useState('positive');
  
  const [currentEx, setCurrentEx] = useState(null);
  const [bank, setBank] = useState([]);
  const [answer, setAnswer] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    loadExercise();
  }, [tense, type]);

  const loadExercise = () => {
    const pool = SB[tense]?.[type];
    if (!pool || !pool.length) {
      setCurrentEx(null);
      return;
    }
    const ex = pool[Math.floor(Math.random() * pool.length)];
    setCurrentEx(ex);
    
    // Create random bank with indices to handle duplicate words
    const newBank = ex.w.map((word, idx) => ({ word, id: idx })).sort(() => Math.random() - 0.5);
    setBank(newBank);
    setAnswer([]);
    setResult(null);
  };

  const handleBankClick = (item) => {
    if (!answer.find(a => a.id === item.id)) {
      setAnswer([...answer, item]);
    }
  };

  const handleAnswerClick = (item) => {
    setAnswer(answer.filter(a => a.id !== item.id));
  };

  const checkAnswer = () => {
    if (!answer.length) return;
    
    const built = answer.map(a => a.word).join(' ');
    const correct = currentEx.w.join(' ');
    
    const isCorrect = built.toLowerCase().replace(/\s+/g, ' ') === correct.toLowerCase().replace(/\s+/g, ' ');
    
    setResult({
      isCorrect,
      correctText: correct,
      tr: currentEx.tr,
      note: currentEx.note
    });
  };

  return (
    <div className="wb-sentence">
      <div className="sb-controls">
        <select className="wb-select" value={tense} onChange={e => setTense(e.target.value)}>
          <option value="present">Geniş Zaman (Present Simple)</option>
          <option value="past">Geçmiş Zaman (Past Simple)</option>
          <option value="future_will">Gelecek (Will)</option>
          <option value="future_going">Gelecek (Be going to)</option>
          <option value="continuous">Şimdiki Zaman (Present Cont.)</option>
          <option value="past_cont">Geçmişte Devam Eden (Past Cont.)</option>
          <option value="perfect">Yakın Geçmiş (Present Perfect)</option>
          <option value="past_perfect">Miş'li Geçmiş (Past Perfect)</option>
          <option value="future_perfect">Gelecekte Tamamlanmış</option>
          <option value="passive">Edilgen Çatı (Passive)</option>
          <option value="modal_can">Yetenek/İzin (Can/Could)</option>
          <option value="modal_must">Zorunluluk (Must/Have to)</option>
          <option value="modal_should">Tavsiye (Should/Ought to)</option>
        </select>

        <select className="wb-select" value={type} onChange={e => setType(e.target.value)}>
          <option value="positive">Olumlu</option>
          <option value="negative">Olumsuz</option>
          <option value="question">Soru</option>
        </select>
      </div>

      {!currentEx ? (
        <div style={{textAlign: 'center', color: 'var(--muted)', marginTop: '20px'}}>Bu kombinasyon için alıştırma yok.</div>
      ) : (
        <div className="sb-workspace">
          <div className="sb-instruction">Cümleyi doğru sırayla kurun:</div>
          <div className="sb-tr">"{currentEx.tr}"</div>

          <div className="sb-answer-area">
            {answer.length === 0 ? (
              <span className="sb-placeholder">Aşağıdan kelime seç…</span>
            ) : (
              answer.map(item => (
                <div key={item.id} className="chip answer-chip" onClick={() => handleAnswerClick(item)} title="Kaldırmak için tıkla">
                  {item.word}
                </div>
              ))
            )}
          </div>

          <div className="sb-bank-area">
            {bank.map(item => {
              const isUsed = answer.find(a => a.id === item.id);
              return (
                <div 
                  key={item.id} 
                  className={`chip bank-chip ${isUsed ? 'used' : ''}`}
                  onClick={() => !isUsed && handleBankClick(item)}
                >
                  {item.word}
                </div>
              );
            })}
          </div>

          <div className="sb-actions">
            <button className="wb-btn" style={{background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)'}} onClick={() => { setAnswer([]); setResult(null); }}>Temizle</button>
            <button className="wb-btn" onClick={checkAnswer}>Kontrol Et</button>
            <button className="wb-btn" style={{background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)'}} onClick={loadExercise}>Geç</button>
          </div>

          {result && (
            <div className={`sb-result ${result.isCorrect ? 'ok' : 'bad'}`}>
              <div className="sb-correct">
                {result.isCorrect ? '🎉 Doğru!' : '✕ Yanlış sıra! Doğrusu:'} {result.correctText}
              </div>
              <div className="sb-note">📌 {result.note}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
