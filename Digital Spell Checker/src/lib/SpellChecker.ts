import { Trie } from './Trie';

export interface WordResult {
  word: string;
  isCorrect: boolean;
  suggestions: string[];
  position: { start: number; end: number };
}

export interface ErrorPattern {
  pattern: string;
  count: number;
  examples: string[];
}

export interface ValidationReport {
  totalWords: number;
  correctWords: number;
  incorrectWords: number;
  accuracy: number;
  results: WordResult[];
  timestamp: Date;
  processingTime: number;
  uniqueErrors: string[];
  errorPatterns: ErrorPattern[];
}

export class SpellChecker {
  private trie = new Trie();
  private loaded = false;

  loadDictionary(words: string[]): void {
    for (const w of words) {
      const c = w.trim().toLowerCase();
      if (c && /^[a-z]+$/.test(c)) this.trie.insert(c);
    }
    this.loaded = true;
  }

  checkWord(word: string): boolean {
    const n = word.toLowerCase().trim();
    if (!n || !/^[a-z]+$/.test(n)) return true;
    return this.trie.search(n);
  }

  getSuggestions(word: string, max = 5): string[] {
    const n = word.toLowerCase().trim();
    if (!n) return [];
    const byDist = this.trie.closestMatches(n, 2, max * 2);
    const byPrefix = this.trie.getWordsWithPrefix(n.slice(0, Math.min(3, n.length)));
    return [...new Set([...byDist, ...byPrefix])].slice(0, max);
  }

  checkText(text: string): WordResult[] {
    const results: WordResult[] = [];
    const rx = /[a-zA-Z]+/g;
    let m: RegExpExecArray | null;
    while ((m = rx.exec(text)) !== null) {
      const word = m[0];
      const isCorrect = this.checkWord(word);
      results.push({
        word,
        isCorrect,
        suggestions: isCorrect ? [] : this.getSuggestions(word),
        position: { start: m.index, end: m.index + word.length },
      });
    }
    return results;
  }

  generateReport(text: string): ValidationReport {
    const t0 = performance.now();
    const results = this.checkText(text);
    const processingTime = performance.now() - t0;
    const correctWords = results.filter(r => r.isCorrect).length;
    const incorrectWords = results.length - correctWords;
    const accuracy = results.length ? (correctWords / results.length) * 100 : 100;
    const uniqueErrors = [...new Set(results.filter(r => !r.isCorrect).map(r => r.word.toLowerCase()))];
    const errorPatterns = this.analyzePatterns(results.filter(r => !r.isCorrect));
    return {
      totalWords: results.length,
      correctWords,
      incorrectWords,
      accuracy,
      results,
      timestamp: new Date(),
      processingTime,
      uniqueErrors,
      errorPatterns,
    };
  }

  private analyzePatterns(errors: WordResult[]): ErrorPattern[] {
    const map = new Map<string, string[]>();
    for (const { word } of errors) {
      const w = word.toLowerCase();
      if (/([a-z])\1/.test(w)) {
        const k = 'Double letters present';
        map.set(k, [...(map.get(k) ?? []), w]);
      }
      if (w.length <= 4) {
        const k = 'Short words (4 letters or fewer)';
        map.set(k, [...(map.get(k) ?? []), w]);
      }
      if (/[aeiou]{3}/.test(w)) {
        const k = 'Triple vowel sequence';
        map.set(k, [...(map.get(k) ?? []), w]);
      }
    }
    return [...map.entries()]
      .map(([pattern, words]) => {
        const unique = [...new Set(words)];
        return { pattern, count: unique.length, examples: unique.slice(0, 3) };
      })
      .sort((a, b) => b.count - a.count);
  }

  addWord(word: string): void {
    this.trie.insert(word);
  }

  getStats() {
    return { isLoaded: this.loaded, ...this.trie.getStats() };
  }
}
