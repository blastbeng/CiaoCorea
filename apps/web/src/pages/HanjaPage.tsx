import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { HanjaResponse, HanjaRoot, HanjaWord } from '@ciaocorea/shared';
import { buildHanjaQuiz, type HanjaQuestion } from '@ciaocorea/engine';
import { api } from '../api';
import { PronounceButton } from '../components/PronounceButton';
import { useAsync } from '../useAsync';

/**
 * Le radici delle parole: non è un corso e non ha stato. È il posto dove si
 * capisce perché una parola nuova non è poi così nuova — 학 in 학교, 학생,
 * 대학 — e dove si vede il rovescio della medaglia: la stessa sillaba può
 * venire da caratteri diversi (수영 è acqua, 수학 è numero). Le famiglie
 * arrivano dal curricolo; il gioco in fondo le rimette alla prova.
 */

function normalise(value: string): string {
  return value.toLocaleLowerCase();
}

function matches(root: HanjaRoot, query: string): boolean {
  if (!query) return true;
  const needle = normalise(query);
  if (
    normalise(root.sound).includes(needle) ||
    normalise(root.hanja).includes(needle) ||
    normalise(root.meaning).includes(needle)
  ) {
    return true;
  }
  return root.words.some(
    (word) =>
      normalise(word.ko).includes(needle) ||
      normalise(word.hanja).includes(needle) ||
      normalise(word.it).includes(needle) ||
      normalise(word.rr).includes(needle),
  );
}

function WordRow({ word }: { word: HanjaWord }) {
  return (
    <li className="hanja-word">
      <span className="hanja-word__ko hangul">
        {word.ko} <PronounceButton text={word.ko} label={word.ko} />
      </span>
      <span className="hanja-word__hanja" lang="zh-Hant">
        {word.hanja}
      </span>
      <span className="hanja-word__rr faint small">{word.rr}</span>
      <span className="hanja-word__it">{word.it}</span>
    </li>
  );
}

function RootCard({ root }: { root: HanjaRoot }) {
  return (
    <article className="card hanja-root" id={`radice-${root.id}`}>
      <div className="hanja-root__head">
        <span className="hanja-root__char" lang="zh-Hant" aria-hidden="true">
          {root.hanja}
        </span>
        <div>
          <h2 className="hanja-root__sound hangul">
            {root.sound} <PronounceButton text={root.sound} label={root.sound} />
          </h2>
          <p className="muted small" style={{ margin: 0 }}>
            {root.meaning}
          </p>
        </div>
        <span className="badge">{root.words.length} parole</span>
      </div>

      {root.note ? <p className="faint small">{root.note}</p> : null}

      <ul className="hanja-word-list">
        {root.words.map((word) => (
          <WordRow key={word.ko} word={word} />
        ))}
      </ul>
    </article>
  );
}

/** Una partita: dieci domande, un clic per risposta, la spiegazione subito. */
function QuizCard({ roots }: { roots: HanjaRoot[] }) {
  const [questions, setQuestions] = useState<HanjaQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const start = () => {
    // Il seme cambia a ogni partita: le domande sono sempre costruite dal dato.
    setQuestions(buildHanjaQuiz(roots, { count: 10, seed: String(Date.now()) }));
    setIndex(0);
    setChosen(null);
    setScore(0);
  };

  const question = questions?.[index];
  const finished = questions !== null && index >= questions.length;
  const correct = question !== undefined && chosen !== null && chosen === question.answer;

  const answer = (option: string) => {
    if (!question || chosen !== null) return;
    setChosen(option);
    if (option === question.answer) setScore((value) => value + 1);
  };

  const next = () => {
    setChosen(null);
    setIndex((value) => value + 1);
  };

  return (
    <section className="card hanja-quiz">
      <div className="row row--between" style={{ marginBottom: '0.4rem' }}>
        <p className="stat-label" style={{ margin: 0 }}>
          Mettiti alla prova
        </p>
        {questions ? (
          <span className="badge">
            {Math.min(index + 1, questions.length)}/{questions.length} · {score} giuste
          </span>
        ) : null}
      </div>

      {questions === null ? (
        <>
          <p className="muted small">
            Dieci domande sulle famiglie: il significato di una radice, il suo carattere, una parola che
            la contiene. Non cambia il percorso e non finisce in nessuna classifica: serve a vedere che
            cosa è rimasto.
          </p>
          <button type="button" className="btn" onClick={start}>
            Comincia
          </button>
        </>
      ) : finished ? (
        <>
          <p style={{ marginTop: 0 }}>
            <strong>
              {score} su {questions.length}
            </strong>{' '}
            {score === questions.length
              ? '— tutte giuste: le famiglie sono entrate.'
              : score >= questions.length * 0.7
                ? '— ci siamo: le radici più frequenti le riconosci.'
                : '— vale la pena rileggere le carte qui sopra prima di riprovare.'}
          </p>
          <button type="button" className="btn" onClick={start}>
            Un’altra partita
          </button>
        </>
      ) : question ? (
        <>
          <p className="hanja-quiz__prompt" style={{ marginTop: 0 }}>
            {question.prompt}
          </p>

          <div className="stack stack--tight" role="group" aria-label="Risposte">
            {question.options.map((option) => {
              const isAnswer = option === question.answer;
              const picked = option === chosen;
              const state =
                chosen === null ? '' : isAnswer ? ' hanja-option--right' : picked ? ' hanja-option--wrong' : '';
              return (
                <button
                  type="button"
                  key={option}
                  className={`hanja-option${state}`}
                  onClick={() => answer(option)}
                  disabled={chosen !== null}
                  aria-pressed={picked}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {chosen !== null ? (
            <div className="stack stack--tight" style={{ marginTop: '0.8rem' }}>
              <p
                className={correct ? 'small hanja-feedback hanja-feedback--right' : 'small hanja-feedback hanja-feedback--wrong'}
                role="status"
              >
                {correct ? 'Giusto. ' : `Non è giusto: la risposta è «${question.answer}». `}
                {question.explain}
              </p>
              <button type="button" className="btn btn--sm" onClick={next}>
                {index + 1 >= questions.length ? 'Vedi il risultato' : 'Domanda dopo'}
              </button>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

export function HanjaPage() {
  const [query, setQuery] = useState('');
  const { data, status, error, reload } = useAsync<HanjaResponse>(() => api.hanja(), []);

  const roots = useMemo(() => {
    const all = data?.roots ?? [];
    return all.filter((root) => matches(root, query.trim()));
  }, [data, query]);

  return (
    <div className="stack">
      <header>
        <h1>Radici delle parole</h1>
        <p className="muted">
          Buona parte del coreano è fatto di parole cinesi (한자어): una sillaba, un carattere, un pezzo di
          significato. <span className="hangul">학</span> compare in <span className="hangul">학교</span>,{' '}
          <span className="hangul">학생</span>, <span className="hangul">대학</span> — e chi lo riconosce non
          parte da zero. Qui ci sono le famiglie che il{' '}
          <Link to="/corso/hanja">corso delle radici</Link> insegna, con tutte le parole che ne sono nate.
        </p>
        <p className="faint small">
          Non serve imparare a scrivere i caratteri. Serve la cosa più utile: chiedersi «da dove viene questa
          parola?» prima di cercarla nel dizionario.
        </p>
      </header>

      {status === 'error' ? (
        <div className="alert alert--error" role="alert">
          {error ?? 'Non riesco a leggere le radici.'}{' '}
          <button type="button" className="btn btn--sm btn--ghost" onClick={() => void reload()}>
            Riprova
          </button>
        </div>
      ) : null}

      {status === 'loading' ? <div className="loading">Apro le famiglie di parole…</div> : null}

      {data ? (
        <>
          <section className="card">
            <div className="row row--between row--wrap" style={{ alignItems: 'flex-end' }}>
              <div className="stack stack--tight" style={{ flex: 1, minWidth: '16rem' }}>
                <label className="stat-label" htmlFor="hanja-search">
                  Cerca una radice o una parola
                </label>
                <input
                  id="hanja-search"
                  className="input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="학, 學, acqua, 전화, hak…"
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
              <p className="faint small" style={{ margin: 0 }}>
                {data.roots.length} radici · {data.totalWords} parole
                {query.trim() ? ` · ${roots.length} famiglie trovate` : ''}
              </p>
            </div>
          </section>

          <QuizCard roots={data.roots} />

          <section className="hanja-grid" aria-label="Le famiglie di parole">
            {roots.map((root) => (
              <RootCard key={root.id} root={root} />
            ))}
          </section>

          {roots.length === 0 ? (
            <div className="card empty">
              <p className="muted">Nessuna radice per «{query.trim()}».</p>
              <p className="muted small">
                Prova una sillaba (<span className="hangul">학</span>), un carattere (
                <span lang="zh-Hant">學</span>) o una parola italiana: «acqua», «scuola».
              </p>
            </div>
          ) : null}

          {data.traps.length > 0 ? (
            <section className="stack stack--tight" aria-labelledby="hanja-traps">
              <h2 id="hanja-traps">La stessa sillaba, due caratteri</h2>
              <p className="muted small">
                È l'avvertimento più importante di questa pagina: una sillaba da sola non è una prova. Prima
                di fidarsi, guardare il carattere — o la parola intera.
              </p>
              <div className="hanja-grid">
                {data.traps.map((trap) => (
                  <article className="card hanja-trap" key={trap.sound}>
                    <p className="stat-label" style={{ margin: 0 }}>
                      <span className="hanja-trap__sound hangul">{trap.sound}</span>
                    </p>
                    <p className="muted small">{trap.note}</p>
                    <ul className="hanja-word-list">
                      {trap.words.map((word) => (
                        <WordRow key={`${trap.sound}-${word.ko}-${word.hanja}`} word={word} />
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <p className="faint small">
            Le famiglie vengono dal curricolo, non da un elenco esterno: ogni parola qui è una parola che il
            percorso insegna, e il controllo del contenuto verifica che ogni sillaba corrisponda al suo
            carattere. Il resto del lessico è nel <Link to="/dizionario">dizionario</Link>, e per capire come
            si legge una parola c'è il <Link to="/pronuncia">laboratorio della pronuncia</Link>.
          </p>
        </>
      ) : null}
    </div>
  );
}
