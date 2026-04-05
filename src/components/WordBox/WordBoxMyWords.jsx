import React, { useState, useEffect } from 'react';
import './WordBoxMyWords.css';

export default function WordBoxMyWords() {
  const [myWords, setMyWords] = useState([]);
  const [en, setEn] = useState('');
  const [tr, setTr] = useState('');
  const [ex, setEx] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wb_my') || '[]');
    setMyWords(saved);
  }, []);

  const saveToStorage = (words) => {
    localStorage.setItem('wb_my', JSON.stringify(words));
    setMyWords(words);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!en.trim() || !tr.trim()) return;

    if (myWords.find(w => w.en.toLowerCase() === en.trim().toLowerCase())) {
      alert('Bu kelime zaten var!');
      return;
    }

    const newWords = [{ en: en.trim(), tr: tr.trim(), ex: ex.trim() }, ...myWords];
    saveToStorage(newWords);
    
    setEn('');
    setTr('');
    setEx('');
  };

  const handleDelete = (index) => {
    const newWords = [...myWords];
    newWords.splice(index, 1);
    saveToStorage(newWords);
  };

  return (
    <div className="wb-mywords">
      <div className="mw-stats">Toplam: {myWords.length} kelime</div>

      <form className="mw-form" onSubmit={handleAdd}>
        <div className="mw-inputs">
          <input 
            type="text" 
            placeholder="İngilizce (örn: ubiquitous)" 
            value={en} 
            onChange={e => setEn(e.target.value)} 
            required 
          />
          <input 
            type="text" 
            placeholder="Türkçe (örn: yaygın)" 
            value={tr} 
            onChange={e => setTr(e.target.value)} 
            required 
          />
          <input 
            type="text" 
            placeholder="Örnek cümle (opsiyonel)" 
            value={ex} 
            onChange={e => setEx(e.target.value)} 
          />
        </div>
        <button type="submit" className="wb-btn mw-add-btn">Ekle</button>
      </form>

      <div className="mw-list">
        {myWords.length === 0 ? (
          <div className="empty-state">Henüz kelime eklemediniz.</div>
        ) : (
          myWords.map((w, i) => (
            <div className="word-row" key={i}>
              <div className="wr-content">
                <div className="wr-en">{w.en}</div>
                <div className="wr-tr">{w.tr}</div>
                {w.ex && <div className="wr-ex">"{w.ex}"</div>}
              </div>
              <button className="wr-del" onClick={() => handleDelete(i)}>✕</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
