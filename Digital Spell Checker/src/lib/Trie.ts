export class TrieNode {
  children: Map<string, TrieNode>;
  isEndOfWord: boolean;

  constructor() {
    this.children = new Map();
    this.isEndOfWord = false;
  }
}

export class Trie {
  private root: TrieNode;
  private totalWords: number;

  constructor() {
    this.root = new TrieNode();
    this.totalWords = 0;
  }

  insert(word: string): void {
    const w = word.toLowerCase().trim();
    if (!w) return;
    let node = this.root;
    for (const ch of w) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch)!;
    }
    if (!node.isEndOfWord) this.totalWords++;
    node.isEndOfWord = true;
  }

  search(word: string): boolean {
    const w = word.toLowerCase().trim();
    let node = this.root;
    for (const ch of w) {
      if (!node.children.has(ch)) return false;
      node = node.children.get(ch)!;
    }
    return node.isEndOfWord;
  }

  startsWith(prefix: string): boolean {
    const p = prefix.toLowerCase().trim();
    let node = this.root;
    for (const ch of p) {
      if (!node.children.has(ch)) return false;
      node = node.children.get(ch)!;
    }
    return true;
  }

  getWordsWithPrefix(prefix: string): string[] {
    const words: string[] = [];
    const p = prefix.toLowerCase().trim();
    let node = this.root;
    for (const ch of p) {
      if (!node.children.has(ch)) return words;
      node = node.children.get(ch)!;
    }
    this.dfs(node, p, words);
    return words;
  }

  private dfs(node: TrieNode, current: string, words: string[]): void {
    if (node.isEndOfWord) words.push(current);
    for (const [ch, child] of node.children) this.dfs(child, current + ch, words);
  }

  getAllWords(): string[] {
    const words: string[] = [];
    this.dfs(this.root, '', words);
    return words;
  }

  levenshtein(a: string, b: string): number {
    const m = a.length, n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
      Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    );
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = a[i-1] === b[j-1]
          ? dp[i-1][j-1]
          : 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
  }

  closestMatches(word: string, maxDist = 2, limit = 8): string[] {
    const w = word.toLowerCase();
    return this.getAllWords()
      .map(dw => ({ word: dw, d: this.levenshtein(w, dw) }))
      .filter(x => x.d <= maxDist)
      .sort((a, b) => a.d - b.d)
      .slice(0, limit)
      .map(x => x.word);
  }

  getStats() {
    return { totalWords: this.totalWords };
  }
}
