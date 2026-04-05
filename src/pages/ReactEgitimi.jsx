import React, { useState, useEffect } from 'react';
import './ReactEgitimi.css';

const chapters = [
  { id: 'b1', title: 'React nedir?', num: 1 },
  { id: 'b2', title: 'JSX nedir?', num: 2 },
  { id: 'b3', title: 'Component nedir?', num: 3 },
  { id: 'b4', title: 'Props — veri gönder', num: 4 },
  { id: 'b5', title: 'State — useState', num: 5 },
  { id: 'b6', title: 'Olaylar — Events', num: 6 },
  { id: 'b7', title: 'Liste ve .map()', num: 7 },
  { id: 'b8', title: 'useEffect — yan etkiler', num: 8 },
  { id: 'b9', title: 'Mini Proje — Todo App', num: 9 },
];

export default function ReactEgitimi() {
  const [activeChapter, setActiveChapter] = useState('b1');
  const [counter, setCounter] = useState(0);
  const [todoInput, setTodoInput] = useState('');
  const [todos, setTodos] = useState([]);
  const [quizStates, setQuizStates] = useState({});

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveChapter(id);
    }
  };

  const handleQuiz = (quizId, isCorrect, e) => {
    setQuizStates(prev => ({
      ...prev,
      [quizId]: { 
        isCorrect, 
        selected: e.target.textContent,
        showResult: true 
      }
    }));
  };

  const addTodo = () => {
    if (!todoInput.trim()) return;
    setTodos([...todos, { id: Date.now(), text: todoInput }]);
    setTodoInput('');
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="re-container">
      {/* HERO */}
      <div className="re-hero">
        <div className="re-hero-badge">Sıfırdan React</div>
        <h1>React<span>.</span>js<br />Öğren</h1>
        <p>Temel kavramlardan mini proje yapımına kadar her şey bu sayfada. Koda bakarak öğren.</p>
        <div className="re-chapter-count">
          <div><span>9</span> Bölüm</div>
          <div><span>20+</span> Kod Örneği</div>
          <div><span>3</span> Mini Proje</div>
        </div>
      </div>

      {/* NAV */}
      <nav className="re-nav-scroll">
        {chapters.map(ch => (
          <button 
            key={ch.id} 
            className={`re-nav-btn ${activeChapter === ch.id ? 'active' : ''}`}
            onClick={() => scrollToSection(ch.id)}
          >
            {ch.num}. {ch.title.split(' ')[0]}
          </button>
        ))}
      </nav>

      <main className="re-main">
        {/* BÖLÜM 1 */}
        <section className="re-chapter" id="b1">
          <div className="re-chapter-header">
            <div className="re-chapter-num">1</div>
            <h2 className="re-chapter-title">React <span>nedir?</span></h2>
          </div>
          <p className="re-prose">
            <strong>React</strong>, Facebook tarafından geliştirilen, kullanıcı arayüzü (UI) yapmak için kullanılan bir JavaScript kütüphanesidir. Normal HTML ile web sayfası yaparsın ama React ile <em>uygulama</em> yaparsın.
          </p>
          <div className="re-info-box">
            <div className="re-info-box-title">💡 Bunu bil</div>
            React, sayfayı yeniden yüklemeden sadece değişen kısımları günceller. Buna <strong>Virtual DOM</strong> denir. Bu yüzden çok hızlıdır.
          </div>
          <div className="re-quiz">
            <div className="re-quiz-q">React ne tür bir şeydir?</div>
            <div className="re-quiz-opts">
              <button className="re-quiz-opt" onClick={(e) => handleQuiz('q1', false, e)}>Programlama dili</button>
              <button className="re-quiz-opt" onClick={(e) => handleQuiz('q1', true, e)}>JavaScript kütüphanesi</button>
              <button className="re-quiz-opt" onClick={(e) => handleQuiz('q1', false, e)}>Tarayıcı</button>
            </div>
            {quizStates.q1?.showResult && (
              <div className={`re-quiz-result ${quizStates.q1.isCorrect ? 'ok' : 'fail'}`}>
                {quizStates.q1.isCorrect ? '✅ Doğru! React bir JS kütüphanesidir.' : '❌ Yanlış, tekrar dene.'}
              </div>
            )}
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 2 */}
        <section className="re-chapter" id="b2">
          <div className="re-chapter-header">
            <div className="re-chapter-num">2</div>
            <h2 className="re-chapter-title">JSX <span>nedir?</span></h2>
          </div>
          <p className="re-prose">
            JSX, JavaScript içinde HTML yazmanı sağlar. React'ın en özel özelliğidir. Normal gibi görünse de aslında JavaScript'e çevrilir.
          </p>
          <div className="re-code-wrap">
            <div className="re-code-header">
              <span className="re-code-lang">JSX — Temel kullanım</span>
            </div>
            <pre>
<span className="c">// Bu JSX'tir — HTML değil!</span>{'\n'}
<span className="k">const</span> <span className="n">element</span> = <span className="t">&lt;h1&gt;</span><span className="n">Merhaba, Dünya!</span><span className="t">&lt;/h1&gt;</span>;{'\n\n'}
<span className="c">// Değişken kullanmak için {'{}'} kullanırsın</span>{'\n'}
<span className="k">const</span> <span className="n">isim</span> = <span className="s">"Kerem"</span>;{'\n'}
<span className="k">const</span> <span className="n">selamlama</span> = <span className="t">&lt;h1&gt;</span><span className="n">Merhaba, </span><span className="jsx">{'{isim}'}</span><span className="n">!</span><span className="t">&lt;/h1&gt;</span>;
            </pre>
          </div>
          <div className="re-info-box yellow">
            <div className="re-info-box-title">⚠️ Dikkat</div>
            JSX içinde JavaScript kodu yazarken mutlaka <strong>{'{ }'}</strong> süslü parantez kullanmalısın.
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 3 */}
        <section className="re-chapter" id="b3">
          <div className="re-chapter-header">
            <div className="re-chapter-num">3</div>
            <h2 className="re-chapter-title">Component <span>nedir?</span></h2>
          </div>
          <p className="re-prose">
            <strong>Component</strong>, kendi başına çalışan bir UI parçasıdır. React uygulamaları bu component'lerin bir araya gelmesinden oluşur.
          </p>
          <div className="re-code-wrap">
            <div className="re-code-header">
              <span className="re-code-lang">JSX — Fonksiyon component</span>
            </div>
            <pre>
<span className="c">// Component adı BÜYÜK harfle başlar!</span>{'\n'}
<span className="k">function</span> <span className="f">Selam</span>() {'{'}{'\n'}
  <span className="k">return</span> <span className="t">&lt;h1&gt;</span><span className="n">Merhaba Dünya!</span><span className="t">&lt;/h1&gt;</span>;{'\n'}
{'}'}
            </pre>
          </div>
          <div className="re-info-box green">
            <div className="re-info-box-title">🔑 Kural</div>
            Component adları her zaman büyük harfle başlar: <strong>Selam</strong>, <strong>NavBar</strong>.
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 4 */}
        <section className="re-chapter" id="b4">
          <div className="re-chapter-header">
            <div className="re-chapter-num">4</div>
            <h2 className="re-chapter-title">Props <span>— veri gönder</span></h2>
          </div>
          <p className="re-prose">
            <strong>Props</strong>, component'e dışarıdan veri göndermeni sağlar. HTML'de src veya href yazmak gibidir.
          </p>
          <div className="re-code-wrap">
            <div className="re-code-header">
              <span className="re-code-lang">JSX — Props kullanımı</span>
            </div>
            <pre>
<span className="k">function</span> <span className="f">Selam</span>(<span className="n">props</span>) {'{'}{'\n'}
  <span className="k">return</span> <span className="t">&lt;h1&gt;</span><span className="n">Merhaba, </span><span className="jsx">{'{props.isim}'}</span><span className="n">!</span><span className="t">&lt;/h1&gt;</span>;{'\n'}
{'}'}
            </pre>
          </div>
          <div className="re-result-box">
            <div className="re-result-header">Çıktı</div>
            <div className="re-result-content">Merhaba, Kerem!</div>
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 5 */}
        <section className="re-chapter" id="b5">
          <div className="re-chapter-header">
            <div className="re-chapter-num">5</div>
            <h2 className="re-chapter-title">State <span>— useState</span></h2>
          </div>
          <p className="re-prose">
            <strong>State</strong>, component'in kendi içindeki değişen veridir. State değiştiğinde React ekranı günceller.
          </p>
          <div className="re-project-demo">
            <div className="re-demo-title">Canlı Demo — Sayaç</div>
            <div className="re-demo-counter">
              <div className="re-demo-num">{counter}</div>
            </div>
            <div className="re-demo-btns">
              <button className="re-demo-btn minus" onClick={() => setCounter(counter - 1)}>−</button>
              <button className="re-demo-btn reset" onClick={() => setCounter(0)}>Sıfırla</button>
              <button className="re-demo-btn plus" onClick={() => setCounter(counter + 1)}>+</button>
            </div>
          </div>
          <div className="re-info-box yellow">
            <div className="re-info-box-title">⚠️ Asla doğrudan değiştirme!</div>
            Her zaman <strong>setSayi()</strong> fonksiyonunu kullan.
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 6 */}
        <section className="re-chapter" id="b6">
          <div className="re-chapter-header">
            <div className="re-chapter-num">6</div>
            <h2 className="re-chapter-title">Olaylar <span>— Events</span></h2>
          </div>
          <p className="re-prose">
            Tıklama (onClick) veya yazma (onChange) gibi etkileşimlere <strong>event</strong> denir.
          </p>
          <div className="re-code-wrap">
            <div className="re-code-header">
              <span className="re-code-lang">JSX — onClick kullanımı</span>
            </div>
            <pre>
<span className="t">&lt;button</span> <span className="p">onClick</span>=<span className="jsx">{'{() => alert("Merhaba!")}'}</span><span className="t">&gt;</span>{'\n'}
  <span className="n">Tıkla</span>{'\n'}
<span className="t">&lt;/button&gt;</span>
            </pre>
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 7 */}
        <section className="re-chapter" id="b7">
          <div className="re-chapter-header">
            <div className="re-chapter-num">7</div>
            <h2 className="re-chapter-title">Liste <span>ve .map()</span></h2>
          </div>
          <p className="re-prose">
            Dizi verilerini göstermek için <em>.map()</em> kullanılır. Her eleman benzersiz bir <strong>key</strong> almalıdır.
          </p>
          <div className="re-code-wrap">
            <div className="re-code-header">
              <span className="re-code-lang">JSX — Liste render</span>
            </div>
            <pre>
<span className="jsx">{'{sehirler.map((sehir, i) => ('}</span>{'\n'}
  <span className="t">&lt;li</span> <span className="p">key</span>=<span className="jsx">{'{i}'}</span><span className="t">&gt;</span><span className="jsx">{'{sehir}'}</span><span className="t">&lt;/li&gt;</span>{'\n'}
<span className="jsx">{'))}'}</span>
            </pre>
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 8 */}
        <section className="re-chapter" id="b8">
          <div className="re-chapter-header">
            <div className="re-chapter-num">8</div>
            <h2 className="re-chapter-title">useEffect <span>— yan etkiler</span></h2>
          </div>
          <p className="re-prose">
            <strong>useEffect</strong>, API'den veri çekmek veya timer başlatmak için kullanılır.
          </p>
          <div className="re-info-box">
            <div className="re-info-box-title">💡 Dependency Array</div>
            <strong>[]</strong> — sadece başta çalışır. <br/>
            <strong>[deger]</strong> — deger değiştiğinde çalışır.
          </div>
        </section>

        <div className="re-divider"></div>

        {/* BÖLÜM 9 */}
        <section className="re-chapter" id="b9">
          <div className="re-chapter-header">
            <div className="re-chapter-num">9</div>
            <h2 className="re-chapter-title">Mini Proje <span>— Todo App</span></h2>
          </div>
          <p className="re-prose">
            Öğrendiklerini bir araya getir! Todo uygulaması yapımı:
          </p>
          <div className="re-project-demo">
            <div className="re-demo-title">Canlı Demo — Todo App</div>
            <div className="re-todo-input-wrap">
              <input 
                className="re-todo-input" 
                placeholder="Yeni görev ekle..." 
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
              />
              <button className="re-todo-add-btn" onClick={addTodo}>Ekle</button>
            </div>
            <ul className="re-todo-list">
              {todos.length === 0 ? (
                <li className="re-todo-empty">Henüz görev yok 🎯</li>
              ) : (
                todos.map(todo => (
                  <li key={todo.id} className="re-todo-item">
                    {todo.text}
                    <button className="re-todo-del" onClick={() => removeTodo(todo.id)}>🗑</button>
                  </li>
                ))
              )}
            </ul>
          </div>
          <div className="re-info-box green">
            <div className="re-info-box-title">🎉 Tebrikler!</div>
            React'ın temellerini öğrendin. Şimdi projeni geliştirmeye devam edebilirsin!
          </div>
        </section>
      </main>

      <footer className="re-footer">
        Hazırlandı <span>♥</span> ile · Sıfırdan React Eğitimi
      </footer>
    </div>
  );
}
