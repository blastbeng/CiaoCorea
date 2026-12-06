import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { DictationItem } from '@ciaocorea/shared';
import { compact } from '@ciaocorea/engine';
import { api } from '../api';
import { HangulInput } from '../components/HangulInput';
import { PronounceButton } from '../components/PronounceButton';
import { MISSING_VOICE_MESSAGE, speakKorean, ttsSupported } from '../pronounce';
import { useAsync } from '../useAsync';

interface Answer {
  item: DictationItem;
  given: string;
  ok: boolean;
}

/** Quanto resta visibile la frase per chi non ha una voce coreana. */
const MEMORY_MS = 4000;

/**
 * Il confronto del dettato non è un voto: la punteggiatura è un dettaglio che
 * chi scrive sotto dettatura non può indovinare. Si confrontano le sillabe e
 * le parole, non le virgole.
 */
function key(text: string): string {
  return compact(text).replace(/[.,!?'"~…·、。！？]/g, '');
}

function Trainer({ items, onRestart }: { items: DictationItem[]; onRestart: () => void }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState<boolean | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [finished, setFinished] = useState(false);
  const [voiceProblem, setVoiceProblem] = useState<string | null>(null);
  const [peek, setPeek] = useState(false);

  const current = items[index];
  const canSpeak = ttsSupported();
  const solved = checked !== null;
  const last = index === items.length - 1;

  function listen(rate?: number) {
    const result = speakKorean(current.speak, rate === undefined ? {} : { rate });
    setVoiceProblem(result === 'no-korean-voice' ? MISSING_VOICE_MESSAGE : null);
  }

  function showBriefly() {
    setPeek(true);
    window.setTimeout(() => setPeek(false), MEMORY_MS);
  }

  function check() {
    if (solved || value.trim() === '') return;
    const ok = key(value) === key(current.answer);
    setChecked(ok);
    setAnswers((previous) => [...previous, { item: current, given: value.trim(), ok }]);
  }

  function next() {
    if (last) {
      setFinished(true);
      return;
    }
    setIndex((position) => position + 1);
    setValue('');
    setChecked(null);
    setPeek(false);
  }

  if (finished) {
    const right = answers.filter((answer) => answer.ok).length;
    return (
      <div className="stack">
        <section className="card stack">
          <h2 style={{ margin: 0 }}>Dettato finito</h2>
          <p className={right === items.length ? 'alert alert--ok' : 'alert alert--info'} role="status">
            {right === items.length
              ? `Tutte giuste: ${right} su ${items.length}. L'orecchio e la mano vanno d'accordo.`
              : `${right} su ${items.length}. Le frasi sbagliate restano qui sotto: rileggile ad alta voce e riascoltale.`}
          </p>
          <ul className="gloss">
            {answers.map((answer) => (
              <li key={answer.item.id}>
                <span className={answer.ok ? 'ko' : 'ko flash-answer'} lang="ko">
                  {answer.item.answer} <PronounceButton text={answer.item.speak} label={answer.item.answer} />
                </span>
                <span className="gloss__it">
                  {answer.ok ? 'giusta' : `hai scritto: ${answer.given || '—'}`}
                </span>
                <span className="faint small">
                  {answer.item.course.title} — {answer.item.lesson.title}
                </span>
              </li>
            ))}
          </ul>
          <div className="row">
            <button type="button" className="btn btn--primary" onClick={onRestart}>
              Un altro dettato
            </button>
            <Link className="btn btn--ghost" to="/ripassi">
              Vai ai ripassi
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="stack">
      <section className="card stack">
        <div className="exercise-head">
          <span className="badge">
            Frase {index + 1}/{items.length}
          </span>
          <div className="progress" style={{ flex: 1 }}>
            <span style={{ width: `${((index + (solved ? 1 : 0)) / items.length) * 100}%` }} />
          </div>
        </div>

        <p className="small faint" style={{ margin: 0 }}>
          {current.course.level} · {current.course.title} — {current.lesson.title} ·{' '}
          {current.syllables} sillabe
        </p>

        <p className="muted" style={{ margin: '0.2rem 0 0' }}>
          Ascolta la frase e scrivila in coreano, con la punteggiatura che vuoi: conta quello che senti.
        </p>

        <div className="row" style={{ alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          {canSpeak ? (
            <>
              <button type="button" className="btn" onClick={() => listen()}>
                Ascolta
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => listen(0.6)}>
                Più lento
              </button>
            </>
          ) : (
            <button type="button" className="btn" onClick={showBriefly}>
              Mostra la frase per {MEMORY_MS / 1000} secondi
            </button>
          )}
        </div>

        {peek ? (
          <p className="ko-lg hangul" lang="ko" aria-live="polite">
            {current.speak}
          </p>
        ) : null}

        {voiceProblem ? (
          <p className="alert alert--info small" role="status">
            {voiceProblem}
          </p>
        ) : null}

        {solved ? (
          <p className="flash-answer hangul" lang="ko">
            {current.answer} <PronounceButton text={current.speak} label={current.answer} />
          </p>
        ) : (
          <HangulInput
            value={value}
            onChange={setValue}
            onSubmit={check}
            placeholder="Scrivi la frase in coreano"
            autoFocus
          />
        )}

        {!solved ? (
          <div className="row">
            <button
              type="button"
              className="btn btn--primary"
              onClick={check}
              disabled={value.trim().length === 0}
            >
              Controlla
            </button>
          </div>
        ) : null}

        {solved ? (
          <div className={`alert ${checked ? 'alert--ok' : 'alert--error'}`} aria-live="polite">
            <p>
              <strong>{checked ? 'Giusto' : 'Non ancora'}</strong> — la frase era{' '}
              <span className="ko" lang="ko">
                {current.answer}
              </span>
            </p>
            {checked ? null : (
              <p className="small">
                Quello che hai scritto: <span className="ko" lang="ko">{value.trim()}</span>
              </p>
            )}
            <p className="small">
              <Link to={`/corso/${current.course.slug}/lezione/${current.lesson.id}`}>
                Torna alla lezione
              </Link>{' '}
              se vuoi rileggerla.
            </p>
            <button type="button" className="btn" onClick={next} autoFocus>
              {last ? 'Vedi il risultato' : 'Frase dopo'}
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}

export function DettatoPage() {
  const state = useAsync(() => api.dictation(), []);

  if (state.status === 'loading') return <div className="loading">Preparo le frasi…</div>;
  if (state.status === 'error') return <div className="alert alert--error">{state.error}</div>;

  const { items, available, lessons } = state.data;

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Esercizi</p>
        <h1>Dettato</h1>
        <p className="muted">
          Una frase alla volta, dalle lezioni che hai già chiuso: si ascolta e si riscrive. Non
          entra nei voti — serve a sentire i confini delle parole e a fissare l'ortografia.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="alert alert--info">
          <p>
            Il dettato pesca dalle lezioni già chiuse, e per ora non ce n'è nessuna con una frase da
            ascoltare. Chiudi una lezione di un corso e torna qui: le sue frasi entreranno nel
            mazzo.
          </p>
          <p>
            <Link className="btn btn--sm" to="/">
              Torna al percorso
            </Link>
          </p>
        </div>
      ) : (
        <>
          <p className="faint small">
            {available} frasi da {lessons} lezioni chiuse · ne arrivano {items.length} per volta.
          </p>
          <Trainer key={items.map((item) => item.id).join('|')} items={items} onRestart={state.reload} />
        </>
      )}
    </div>
  );
}
