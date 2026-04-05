import React, { useState } from 'react';
import { GRAMMAR_GROUPS, TOBE_DATA } from '../../data/wordBoxData';
import './WordBoxGrammar.css';

export default function WordBoxGrammar() {
  const [activeId, setActiveId] = useState(GRAMMAR_GROUPS[0].items[0].id);

  const activeGrammar = GRAMMAR_GROUPS.flatMap(g => g.items).find(i => i.id === activeId);

  return (
    <div className="wb-grammar">
      <div className="g-layout">
        <div className="g-sidebar">
          {GRAMMAR_GROUPS.map((group, i) => (
            <div key={i} className="g-group">
              <div className="g-group-label">{group.label}</div>
              <div className="g-group-items">
                {group.items.map(item => (
                  <button 
                    key={item.id} 
                    className={`g-tab ${activeId === item.id ? 'active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="g-content">
          {activeGrammar && (
            <div className="grammar-card">
              <h2 className="g-title">{activeGrammar.title}</h2>
              <div className="g-desc" dangerouslySetInnerHTML={{__html: activeGrammar.desc}}></div>
              
              {activeGrammar.formula && (
                <div className="g-formula">{activeGrammar.formula}</div>
              )}

              {activeGrammar.tobe ? (
                <>
                  <table className="tobe-table">
                    <thead>
                      <tr>
                        <th>Özne</th>
                        <th style={{color: 'var(--green)'}}>Olumlu</th>
                        <th style={{color: 'var(--red)'}}>Olumsuz</th>
                        <th style={{color: 'var(--blue)'}}>Past</th>
                        <th>Örnek</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TOBE_DATA.map((r, idx) => (
                        <tr key={idx}>
                          <td className="pron">{r.p}</td>
                          <td style={{color: 'var(--green)'}}>{r.pos}</td>
                          <td className="neg">{r.neg}</td>
                          <td style={{color: 'var(--blue)'}}>{r.past}</td>
                          <td className="eg">{r.ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="g-tobe-notes">
                    <b style={{color: 'var(--gold2)'}}>Kısa Formlar:</b> I'm · You're · He's / She's / It's · We're · They're<br/>
                    <b style={{color: 'var(--gold2)'}}>Soru:</b> Am I? · Are you? · Is he/she/it? · Are we/they?<br/>
                    <b style={{color: 'var(--gold2)'}}>Olumsuz Kısaltma:</b> isn't · aren't · wasn't · weren't
                  </div>
                </>
              ) : (
                <div className="g-examples">
                  {activeGrammar.ex.map((ex, idx) => (
                    <div className="g-ex" key={idx}>
                      <div className="en" dangerouslySetInnerHTML={{__html: ex.en}}></div>
                      <div className="tr">{ex.tr}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
