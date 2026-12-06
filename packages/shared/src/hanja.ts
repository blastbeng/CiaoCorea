/* ------------------------------------------------------------------------- *
 * Le radici delle parole: il coreano è pieno di parole cinesi (한자어) fatte
 * di pezzi che tornano — 학 (學) in 학교, 학생, 대학. Qui vivono i tipi di
 * quella famiglia: la sillaba, il carattere, il significato e le parole che
 * ne sono nate. Non è un corso a sé: è lo strumento che fa vedere perché una
 * parola nuova non è poi così nuova.
 * ------------------------------------------------------------------------- */

/**
 * Una parola composta da hanja. `ko` e `hanja` hanno lo stesso numero di
 * sillabe e di caratteri, uno per posizione: 학교 ↔ 學校, 학 ↔ 學 e 교 ↔ 校.
 * È questa corrispondenza che il controllo del contenuto verifica.
 */
export interface HanjaWord {
  /** La parola in Hangul. */
  ko: string;
  /** La stessa parola in hanja, carattere per carattere. */
  hanja: string;
  /** La romanizzazione (Revised Romanization). */
  rr: string;
  /** Il significato in italiano. */
  it: string;
}

/** Una radice: una sillaba, un carattere, un'idea, molte parole. */
export interface HanjaRoot {
  /** Chiave stabile, in lettere: `hak`, `guk`, `in`. */
  id: string;
  /** Il carattere cinese: 學. */
  hanja: string;
  /** La sillaba coreana con cui si legge: 학. */
  sound: string;
  /** L'idea che porta, in italiano: «studiare, imparare». */
  meaning: string;
  /** Perché la famiglia funziona — o dove il significato non è la somma dei pezzi. */
  note?: string;
  /** Le parole nate da questa radice. */
  words: HanjaWord[];
}

/**
 * Una trappola: la stessa sillaba che viene da due caratteri diversi. È il
 * motivo per cui una sillaba da sola non è una prova — 수 di 수영 è 水
 * (acqua), 수 di 수학 è 數 (numero) — e vale la pena dirlo prima che lo
 * studente lo scopra sbagliando.
 */
export interface HanjaTrap {
  /** La sillaba ambigua: 수, 시, 일, 화, 전. */
  sound: string;
  /** Che cosa cambia fra i due caratteri. */
  note: string;
  /** Le parole che mostrano i due caratteri, a coppie. */
  words: HanjaWord[];
}

export interface HanjaResponse {
  roots: HanjaRoot[];
  traps: HanjaTrap[];
  /** Quante parole compaiono nelle famiglie: è la misura della pagina. */
  totalWords: number;
}
