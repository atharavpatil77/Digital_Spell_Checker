import { useState } from 'react';
import {
  BookOpen, Target, FileText, Code, Calculator, TrendingUp,
  AlertTriangle, Lightbulb, CheckCircle, ChevronDown, ChevronUp,
  Layers, GitBranch, Database, Search, Clock, Zap, Home, BarChart3,
} from 'lucide-react';

interface Props { onBack: () => void; }

export default function DocsView({ onBack }: Props) {
  const [open, setOpen] = useState<string>('problem');
  const toggle = (id: string) => setOpen(p => p === id ? '' : id);

  const Section = ({ id, num, title, icon, children }: {
    id: string; num: string; title: string; icon: React.ReactNode; children: React.ReactNode;
  }) => (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
      <button onClick={() => toggle(id)} className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50 transition-colors">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">{icon}</div>
          <span className="font-semibold text-slate-800">{num}. {title}</span>
        </div>
        {open === id ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>
      {open === id && <div className="px-6 pb-6 border-t border-slate-100 pt-6">{children}</div>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/25">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Academic Documentation</h1>
              <p className="text-xs text-slate-500">Digital Spell Checker · B.Tech Project</p>
            </div>
          </div>
          <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium">
            <Home className="w-4 h-4" />Back to App
          </button>
        </div>
      </header>

      {/* Quick nav pills */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-2">
          {[
            ['problem','Problem'],['objectives','Objectives'],['product','Product'],['features','Features'],
            ['tech','Technical'],['questions','Questions'],['algorithms','Algorithms'],['complexity','Complexity'],
            ['advantages','Advantages'],['limitations','Limitations'],['future','Future'],['viva','Viva Q&A'],['ppt','PPT'],
          ].map(([id, label]) => (
            <button key={id} onClick={() => setOpen(id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${open === id ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >{label}</button>
          ))}
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">

        {/* 1. Problem Statement */}
        <Section id="problem" num="1" title="Problem Statement" icon={<FileText className="w-5 h-5" />}>
          <div className="space-y-5">
            <p className="text-slate-600 leading-relaxed">In the digital age, written communication dominates personal and professional interactions. Spelling accuracy directly impacts credibility and effectiveness. Traditional spell-checking approaches using linear search through dictionaries are computationally expensive — O(N×L) per word — creating a need for more efficient solutions.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Performance Challenges</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  {['Large dictionary sizes (100,000+ words)','Linear search is O(N×L) per word','Real-time checking requires instant results','Memory constraints on limited devices'].map(t => <li key={t}>· {t}</li>)}
                </ul>
              </div>
              <div className="bg-amber-50 rounded-xl p-4">
                <h4 className="font-semibold text-amber-800 mb-2">Accuracy Challenges</h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  {['Distinguishing valid words from typos','Generating relevant correction suggestions','Handling homophones and near-misses','Context-dependent word validation'].map(t => <li key={t}>· {t}</li>)}
                </ul>
              </div>
            </div>
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-5 border border-blue-100">
              <h4 className="font-bold text-slate-800 mb-1">The Trie Solution</h4>
              <p className="text-slate-600 text-sm">The Trie (Prefix Tree) organises words character by character, enabling <strong>O(L)</strong> lookup independent of dictionary size. This makes real-time spell checking feasible even with massive dictionaries.</p>
            </div>
          </div>
        </Section>

        {/* 2. Objectives */}
        <Section id="objectives" num="2" title="Objectives" icon={<Target className="w-5 h-5" />}>
          <div className="space-y-3">
            {[
              ['Build an Efficient Trie-Based Dictionary System','Implement a robust Trie for organising dictionary words with optimal memory usage.'],
              ['Implement Fast O(L) Insertion and Lookup','Achieve constant-time (per character) operations independent of vocabulary size.'],
              ['Detect Incorrect Spellings Accurately','Flag words absent from the Trie dictionary in real time.'],
              ['Generate Meaningful Correction Suggestions','Use Levenshtein distance to find the closest valid alternatives.'],
              ['Produce a Detailed Word Validation Report','Show accuracy metrics, unique errors, error patterns, and downloadable output.'],
              ['Demonstrate Trie Performance Advantages','Compare O(L) Trie lookup vs O(N×L) linear search empirically.'],
            ].map(([title, desc], i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">{i+1}</div>
                <div><h4 className="font-semibold text-slate-800">{title}</h4><p className="text-slate-600 text-sm mt-0.5">{desc}</p></div>
              </div>
            ))}
          </div>
        </Section>

        {/* 3. Product Details */}
        <Section id="product" num="3" title="Product Details" icon={<BookOpen className="w-5 h-5" />}>
          <div className="space-y-5">
            <p className="text-slate-600">The Digital Spell Checker is a browser-based text validation tool that analyses text for spelling accuracy, identifies errors, and provides intelligent correction suggestions — all powered by an in-memory Trie data structure.</p>
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Target Users</h4>
              <div className="grid md:grid-cols-2 gap-3">
                {[['Students','Academic papers, assignments, thesis'],['Teachers & Educators','Grading, feedback, course materials'],['Writers & Editors','Manuscripts, articles, books'],['Content Creators','Blogs, social media, marketing copy'],['Journalists','News articles, reports, press releases'],['Office Professionals','Emails, reports, presentations']].map(([role,use]) => (
                  <div key={role} className="bg-emerald-50 rounded-xl p-4">
                    <h5 className="font-semibold text-emerald-800">{role}</h5>
                    <p className="text-sm text-emerald-700">{use}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Inputs / Outputs</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <h5 className="font-semibold text-blue-800 mb-2">Inputs</h5>
                  <ul className="text-sm text-blue-700 space-y-1">{['Plain text (words, sentences, paragraphs)','Pasted content from documents','Custom dictionary words'].map(t=><li key={t}>· {t}</li>)}</ul>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <h5 className="font-semibold text-green-800 mb-2">Outputs</h5>
                  <ul className="text-sm text-green-700 space-y-1">{['Highlighted misspelled words (red)','Ranked correction suggestions','Detailed validation report','Downloadable .txt report'].map(t=><li key={t}>· {t}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 4. Core Features */}
        <Section id="features" num="4" title="Core Features" icon={<Layers className="w-5 h-5" />}>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { title:'Trie Dictionary System', icon:<Database className="w-5 h-5"/>, items:['Word insertion in O(L)','Exact word search in O(L)','Prefix matching in O(L)','Shared prefix compression'] },
              { title:'Spell Checker Module', icon:<Search className="w-5 h-5"/>, items:['Text tokenisation with regex','Case-insensitive normalisation','Non-alphabetic token skipping','Batch text validation'] },
              { title:'Suggestion Engine', icon:<Lightbulb className="w-5 h-5"/>, items:['Levenshtein edit distance','Max-distance threshold (2)','Ranked by similarity','Prefix-based fallback'] },
              { title:'Editor Interface', icon:<FileText className="w-5 h-5"/>, items:['Red highlight for errors','Click-to-select word','One-click correction','Auto re-check after fix'] },
              { title:'Validation Report', icon:<BarChart3 className="w-5 h-5"/>, items:['Accuracy percentage','Unique error listing','Error pattern detection','Downloadable .txt output'] },
            ].map(({ title, icon, items }) => (
              <div key={title} className="bg-slate-50 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3"><div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{icon}</div><h4 className="font-semibold text-slate-800">{title}</h4></div>
                <ul className="space-y-1">{items.map(i=><li key={i} className="text-sm text-slate-600 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"/>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        {/* 5. Technical Implementation */}
        <Section id="tech" num="5" title="Technical Implementation" icon={<Code className="w-5 h-5" />}>
          <div className="space-y-5">
            <div>
              <h4 className="font-bold text-slate-800 mb-2">Trie Node Structure</h4>
              <div className="bg-slate-900 rounded-xl p-4">
                <pre className="text-sm text-green-400 font-mono">{`class TrieNode {
  children: Map<string, TrieNode>; // char → child node
  isEndOfWord: boolean;            // marks a complete word
}`}</pre>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-2">Dictionary Storage Mechanism</h4>
              <p className="text-slate-600 text-sm">Words share common prefix paths. "cat", "car", and "card" need only 5 nodes: <code className="bg-slate-100 px-1 rounded">c→a→t</code> and <code className="bg-slate-100 px-1 rounded">c→a→r→d</code>, sharing "ca".</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-2">Spell-Check Workflow</h4>
              <ol className="list-decimal list-inside text-slate-600 text-sm space-y-1">
                <li><strong>Tokenise:</strong> extract words using <code className="bg-slate-100 px-1 rounded">/[a-zA-Z]+/g</code></li>
                <li><strong>Normalise:</strong> convert to lowercase, trim whitespace</li>
                <li><strong>Search Trie:</strong> traverse character by character</li>
                <li><strong>Flag errors:</strong> words not reaching an <code className="bg-slate-100 px-1 rounded">isEndOfWord</code> node</li>
                <li><strong>Generate suggestions:</strong> Levenshtein distance ≤ 2</li>
              </ol>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-2">Levenshtein Distance — Dynamic Programming</h4>
              <div className="bg-slate-900 rounded-xl p-4">
                <pre className="text-sm text-green-400 font-mono">{`function levenshtein(a, b):
  dp[i][j] = a[0..i] → b[0..j] min edits
  if a[i] == b[j]: dp[i][j] = dp[i-1][j-1]
  else: dp[i][j] = 1 + min(substitute, delete, insert)`}</pre>
              </div>
            </div>
          </div>
        </Section>

        {/* 6. Required Questions */}
        <Section id="questions" num="6" title="Required Questions" icon={<GitBranch className="w-5 h-5" />}>
          <div className="space-y-5">
            {[
              {
                q:'Q1 — Why does Trie verification rely on string-length traversal limits rather than vocabulary size?',
                bg:'bg-indigo-50', border:'border-indigo-100', text:'text-indigo-900', head:'text-indigo-800',
                body:`Each word in a Trie maps to a unique root-to-node path of length L (word length). The search algorithm visits exactly one node per character — never backtracks or scans siblings — so the traversal is strictly bounded by L, not N (dictionary size).

Time complexity: O(L) for Trie vs O(N·L) for linear search.
For a 100,000-word dictionary searching "spell" (5 chars): Trie = 5 steps, linear ≈ 500,000 comparisons.`,
              },
              {
                q:'Q2 — Detail user interaction events when the interface flags misspelled text.',
                bg:'bg-blue-50', border:'border-blue-100', text:'text-blue-900', head:'text-blue-800',
                body:`1. User types/pastes text into the editor textarea.
2. User clicks "Check Spelling" — SpellChecker.generateReport() runs.
3. Each token is searched in the Trie. Non-matching tokens are flagged.
4. Report view renders: misspelled words wrapped in red <span> with cursor: pointer.
5. User clicks a red word → state update: selectedWord set.
6. Suggestion panel renders top-5 ranked corrections.
7. User clicks a suggestion → applySuggestion() replaces word in text string.
8. Text is automatically re-checked → report refreshes.`,
              },
              {
                q:'Q3 — Pseudocode for Trie string-check with adjacent-branch suggestions.',
                bg:'bg-slate-50', border:'border-slate-200', text:'text-slate-700', head:'text-slate-800',
                body:`FUNCTION CheckWithSuggestions(word, trie, maxDist=2):
  word ← normalize(word)

  // Exact match via Trie traversal
  IF trie.search(word) = TRUE:
    RETURN (correct: true, suggestions: [])

  // Suggestion generation via edit distance
  candidates ← []
  FOR each dictWord IN trie.getAllWords():
    dist ← levenshtein(word, dictWord)
    IF dist ≤ maxDist:
      candidates.append({word: dictWord, dist})

  // Also try prefix overlap
  prefixWords ← trie.getWordsWithPrefix(word[0:3])
  candidates.extend(prefixWords)

  candidates ← deduplicate(candidates)
  candidates.sortBy(ascending dist)
  RETURN (correct: false, suggestions: candidates[0:5])`,
              },
              {
                q:'Q4 — Memory advantages of DAWG over Trie.',
                bg:'bg-purple-50', border:'border-purple-100', text:'text-purple-900', head:'text-purple-800',
                body:`DAWG (Directed Acyclic Word Graph) extends Trie compression:
• Trie shares common prefixes only.
• DAWG additionally shares common suffixes by merging equivalent sub-trees.

Benefits: Up to 50–80% memory reduction. Maintains O(L) search.
Trade-offs: More complex construction (O(N·L·L) build), harder to insert new words, no per-word frequency data.
Use cases: Mobile apps, embedded systems, large static dictionaries.`,
              },
              {
                q:'Q5 — Formatting rules for the Word Validation Report.',
                bg:'bg-green-50', border:'border-green-100', text:'text-green-900', head:'text-green-800',
                body:`Report sections (in order):
1. HEADER — title, generated timestamp, processing time.
2. SUMMARY — total/correct/misspelled counts, accuracy %.
3. MISSPELLED WORDS — alphabetically sorted unique errors.
4. ERROR PATTERNS — grouped structural trends (double letters, short words, vowel clusters) with counts and examples.
5. WORD-BY-WORD TABLE — columns: Word | Status | Top Suggestions.

Structural Trends Help: Section 4 lets editors spot systemic issues (e.g., repeated double-letter confusion) rather than treating each error in isolation.`,
              },
            ].map(({ q, bg, border, text, head, body }, i) => (
              <div key={i} className={`${bg} rounded-xl p-5 border ${border}`}>
                <h4 className={`font-bold ${head} mb-3 text-sm`}>{q}</h4>
                <pre className={`${text} text-xs font-mono whitespace-pre-wrap leading-relaxed`}>{body}</pre>
              </div>
            ))}
          </div>
        </Section>

        {/* 7. Algorithms */}
        <Section id="algorithms" num="7" title="Algorithms and Pseudocode" icon={<GitBranch className="w-5 h-5" />}>
          <div className="space-y-5">
            {[
              ['Insert(word)',`ALGORITHM Insert(word):
  word ← word.toLowerCase().trim()
  node ← root
  FOR each character ch IN word:
    IF ch NOT IN node.children:
      node.children[ch] ← new TrieNode()
    node ← node.children[ch]
  node.isEndOfWord ← TRUE
  totalWords ← totalWords + 1
  // Time: O(L)  Space: O(L)`],
              ['Search(word)',`ALGORITHM Search(word):
  word ← word.toLowerCase().trim()
  node ← root
  FOR each character ch IN word:
    IF ch NOT IN node.children:
      RETURN FALSE          // mismatch → word absent
    node ← node.children[ch]
  RETURN node.isEndOfWord   // must end at a word node
  // Time: O(L)  Space: O(1)`],
              ['StartsWith(prefix)',`ALGORITHM StartsWith(prefix):
  prefix ← prefix.toLowerCase()
  node ← root
  FOR each character ch IN prefix:
    IF ch NOT IN node.children: RETURN FALSE
    node ← node.children[ch]
  RETURN TRUE   // prefix path exists
  // Time: O(L)  Space: O(1)`],
              ['SpellCheck(text)',`ALGORITHM SpellCheck(text):
  tokens ← extractWords(text)  // regex /[a-zA-Z]+/g
  results ← []
  FOR each token IN tokens:
    word ← normalize(token)
    isCorrect ← Search(word)
    suggestions ← isCorrect ? [] : GenerateSuggestions(word)
    results.append({ word, isCorrect, suggestions, position })
  RETURN results
  // Time: O(W × L)  Space: O(W)`],
              ['GenerateSuggestions(word)',`ALGORITHM GenerateSuggestions(word, maxDist=2, limit=5):
  candidates ← []
  FOR each dictWord IN GetAllWords():
    d ← Levenshtein(word, dictWord)
    IF d ≤ maxDist: candidates.append({dictWord, d})
  candidates.sortBy(ascending d)
  RETURN candidates[0 : limit].map(c → c.dictWord)
  // Time: O(D × L²)  Space: O(L²)`],
              ['ValidationReport(text)',`ALGORITHM ValidationReport(text):
  t0 ← now()
  results ← SpellCheck(text)
  correct ← COUNT(r IN results WHERE r.isCorrect)
  incorrect ← |results| - correct
  accuracy ← (correct / |results|) × 100
  uniqueErrors ← DISTINCT incorrect words
  patterns ← AnalyseErrorPatterns(incorrect results)
  RETURN { totalWords, correct, incorrect, accuracy,
           results, uniqueErrors, patterns,
           processingTime: now() - t0 }`],
            ].map(([name, code]) => (
              <div key={name as string}>
                <h4 className="font-bold text-slate-800 mb-2">{name as string}</h4>
                <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
                  <pre className="text-xs text-green-400 font-mono whitespace-pre">{code as string}</pre>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 8. Complexity */}
        <Section id="complexity" num="8" title="Complexity Analysis" icon={<Calculator className="w-5 h-5" />}>
          <div className="space-y-5">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-xl overflow-hidden text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                    {['Operation','Time Complexity','Space Complexity','Notes'].map(h=><th key={h} className="px-4 py-3 text-left font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    ['Insert','O(L)','O(L)','L = word length; new nodes created'],
                    ['Search','O(L)','O(1)','No extra memory; traversal only'],
                    ['Prefix Search (StartsWith)','O(L)','O(1)','L = prefix length'],
                    ['Get Words with Prefix','O(P + W)','O(W)','P = prefix len, W = matched words'],
                    ['Suggestion Generation','O(D × L²)','O(L²)','D = dict size; DP matrix per pair'],
                    ['Dictionary Loading','O(N × L)','O(N × L)','N = word count, L = avg length'],
                    ['SpellCheck(text)','O(W × L)','O(W)','W = words in input text'],
                    ['Validation Report','O(W × L + E)','O(W)','E = error analysis overhead'],
                  ].map(([op,...rest],i)=>(
                    <tr key={op} className={i%2===0?'bg-slate-50':''}>
                      <td className="px-4 py-3 font-medium">{op}</td>
                      {rest.map((v,j)=><td key={j} className={`px-4 py-3 font-mono ${j===0?'text-green-600':j===1?'text-amber-600':'text-slate-500 text-xs font-sans'}`}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100">
              <h4 className="font-bold text-green-800 mb-1">Key Insight</h4>
              <p className="text-green-700 text-sm">Core Trie operations depend only on word length L, never on dictionary size N. A 100,000-word dictionary and a 10-word dictionary both resolve "spell" (L=5) in exactly 5 steps.</p>
            </div>
          </div>
        </Section>

        {/* 9. Advantages */}
        <Section id="advantages" num="9" title="Advantages of Trie-Based Spell Checking" icon={<TrendingUp className="w-5 h-5" />}>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon:<Clock className="w-5 h-5 text-blue-500"/>, title:'Fast O(L) Lookup', desc:'Lookup time is proportional only to word length, not vocabulary size. Scales gracefully to millions of words.' },
              { icon:<Search className="w-5 h-5 text-green-500"/>, title:'Efficient Prefix Matching', desc:'All words sharing a prefix share nodes. Autocomplete and prefix queries are natural operations.' },
              { icon:<Zap className="w-5 h-5 text-amber-500"/>, title:'Real-Time Validation', desc:'Instant spelling feedback as users type. No perceptible delay even with large dictionaries.' },
              { icon:<Lightbulb className="w-5 h-5 text-purple-500"/>, title:'Autocomplete Capability', desc:'DFS from any prefix node yields all completions — enabling intelligent word completion.' },
              { icon:<Cpu className="w-5 h-5 text-indigo-500"/>, title:'Memory-Efficient Prefixes', desc:'Common prefixes are stored only once. "pre" in "prepare", "present", "prefix" shares 3 nodes.' },
              { icon:<CheckCircle className="w-5 h-5 text-emerald-500"/>, title:'Deterministic Performance', desc:'No hash collisions, no worst-case spikes. Every query completes in exactly L steps.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <div className="flex items-center gap-3 mb-2">{icon}<h4 className="font-semibold text-slate-800">{title}</h4></div>
                <p className="text-sm text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 10. Limitations */}
        <Section id="limitations" num="10" title="Limitations" icon={<AlertTriangle className="w-5 h-5" />}>
          <div className="space-y-4">
            {[
              { title:'High Memory Usage', sev:'high', desc:'Each unique character at each depth requires a node. A worst-case Trie with no shared prefixes stores N×L nodes — far more than a sorted array.' },
              { title:'Sparse Nodes Waste Space', sev:'medium', desc:'Nodes with a single child waste memory. Long unique words (e.g., "xylophone") create chains with no branching.' },
              { title:'Large Dictionary Challenges', sev:'high', desc:'Dictionaries with 500K+ words may exceed available RAM. Compressed alternatives (DAWG, Radix tree) are needed at that scale.' },
              { title:'Context-Unaware Corrections', sev:'low', desc:'"there" vs "their" are both valid spellings. The Trie cannot detect contextually incorrect (but orthographically valid) words.' },
            ].map(({ title, sev, desc }) => (
              <div key={title} className={`rounded-xl p-5 border ${sev==='high'?'bg-red-50 border-red-200':sev==='medium'?'bg-amber-50 border-amber-200':'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className={`w-4 h-4 ${sev==='high'?'text-red-500':sev==='medium'?'text-amber-500':'text-slate-400'}`} />
                  <span className="font-semibold text-slate-800">{title}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${sev==='high'?'bg-red-200 text-red-700':sev==='medium'?'bg-amber-200 text-amber-700':'bg-slate-200 text-slate-600'}`}>{sev}</span>
                </div>
                <p className="text-sm text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 11. Future Enhancements */}
        <Section id="future" num="11" title="Future Enhancements" icon={<Lightbulb className="w-5 h-5" />}>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              ['DAWG Implementation','Replace Trie with DAWG for 50–80% memory reduction by sharing common suffixes.'],
              ['Weighted Levenshtein','Add transposition weight (Damerau–Levenshtein) for more natural corrections.'],
              ['ML-Based Suggestions','Train a language model on correction pairs for context-aware ranking.'],
              ['Multilingual Dictionaries','Unicode character support and locale-specific rules for global use.'],
              ['Grammar Checking','Integrate POS tagging and grammar rules beyond spelling validation.'],
              ['Personalised Dictionary','Learn from user corrections and custom vocabulary additions.'],
              ['Voice-to-Text Checking','Real-time phonetic spell checking for speech recognition output.'],
              ['Cloud Sync','Sync custom dictionaries across devices for consistent personal vocabulary.'],
            ].map(([title, desc]) => (
              <div key={title} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-100">
                <h4 className="font-semibold text-indigo-800 mb-1">{title}</h4>
                <p className="text-sm text-indigo-600">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 12. Viva Q&A */}
        <Section id="viva" num="12" title="Viva Questions & Answers (25)" icon={<CheckCircle className="w-5 h-5" />}>
          <div className="space-y-3">
            {[
              ['What is a Trie data structure?','A Trie (prefix tree) is a tree where each node represents a character. Paths from root to leaf represent strings. The name derives from "reTRIEval".'],
              ['Why prefer Trie over array/hashmap for spell checking?','Trie gives O(L) search vs O(N×L) linear search or O(L) hash (with collision risk). It additionally enables prefix queries natively.'],
              ['What is time complexity of Trie insert?','O(L) where L is the word length. One node is visited per character.'],
              ['What is time complexity of Trie search?','O(L) — traversal visits at most L nodes before reaching the end-of-word marker.'],
              ['What is Levenshtein distance?','The minimum number of single-character edits (insert, delete, substitute) to transform one string into another. Computed via DP in O(m×n).'],
              ['How are suggestions generated?','All dictionary words are compared to the misspelled word using Levenshtein distance. Words within threshold (≤2 edits) are collected and sorted by distance.'],
              ['What does the isEndOfWord flag do?','It marks complete words at intermediate nodes — distinguishing "cat" from the prefix "ca" of "catalog".'],
              ['What is space complexity of a Trie?','O(N×L) worst case where N = words, L = average length. Shared prefixes reduce this in practice.'],
              ['How does Trie differ from a hash table?','Trie supports prefix search natively; hash table does not. Trie lookup is O(L); hash table is O(L) average but O(N) worst case with collisions.'],
              ['What is a DAWG?','Directed Acyclic Word Graph — extends Trie by also sharing common suffixes, reducing memory by 50–80%.'],
              ['What are DAWG trade-offs?','More complex to build; insertions are expensive; no per-word frequency; best for static dictionaries.'],
              ['What is a Radix Tree (compressed Trie)?','Chains of single-child nodes are merged into single edges labeled with substrings, reducing node count.'],
              ['How does text tokenisation work here?','The regex /[a-zA-Z]+/g extracts alphabetic sequences with their start/end positions from the input string.'],
              ['Why normalise to lowercase?','The Trie stores lowercase; normalisation ensures case-insensitive matching without duplicating nodes.'],
              ['What is prefix search used for?','Autocomplete: given "pre", find all words starting with "pre" via DFS from the "e" node of that path.'],
              ['What is the worst-case Trie?','Words with no shared prefixes (e.g., every word starts with a unique character) — no compression benefit; full N×L nodes.'],
              ['How do you delete a word from a Trie?','Clear its isEndOfWord flag. Optionally prune leaf chains bottom-up if nodes become unreachable. O(L) time.'],
              ['How would you make spell checking parallel?','Split text into chunks; each worker thread searches a chunk in the shared (read-only) Trie. Merge results.'],
              ['What are homophones and why are they problematic?','Words that sound alike but differ in spelling (there/their/they\'re). A Trie cannot detect contextually wrong usage.'],
              ['How does validation report help editors?','Error patterns group structural mistakes — double letters, short words, vowel clusters — letting editors address root causes not just individual errors.'],
              ['What is Damerau–Levenshtein distance?','Adds transposition (swapping adjacent chars) as a single edit. Catches typos like "teh" → "the".'],
              ['What is the significance of O(L) vs O(N)?','L (word length) is bounded — longest English word ≈ 45 chars. N (dictionary size) is unbounded. O(L) means performance never degrades as vocabulary grows.'],
              ['How would you store word frequency?','Add a count field to TrieNode.isEndOfWord node; increment on each insert. Used to rank common words higher in suggestions.'],
              ['Can Trie support wildcard search?','Yes — DFS with a special "match any character" branch at wildcard positions. O(N×L) worst case.'],
              ['What is the conclusion of this project?','The Trie data structure enables efficient O(L) spell checking with natural prefix support. Combined with Levenshtein suggestions and a structured validation report, it provides a complete, production-grade spell-checking solution.'],
            ].map(([q, a], i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 bg-blue-500 text-white rounded-lg flex items-center justify-center text-xs font-bold">{i+1}</span>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{q}</p>
                    <p className="text-slate-600 text-sm mt-1">{a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 13. PPT */}
        <Section id="ppt" num="13" title="PPT Slide Content (12 Slides)" icon={<FileText className="w-5 h-5" />}>
          <div className="space-y-3">
            {[
              ['Slide 1 — Title',['Digital Spell Checker','Trie (Prefix Tree) Data Structure','B.Tech Academic Project | [Name] | [Roll No] | [Department]']],
              ['Slide 2 — Problem Statement',['Spell errors reduce credibility and clarity','Linear search O(N×L) is too slow for real-time use','Need: O(L) lookup independent of dictionary size','Goal: real-time, accurate, suggestion-generating checker']],
              ['Slide 3 — Objectives',['Build efficient Trie dictionary system','Implement O(L) insert and search','Detect misspellings accurately','Generate ranked correction suggestions','Produce downloadable Word Validation Report']],
              ['Slide 4 — What is a Trie?',['Tree structure for string retrieval','Each node = one character','Root-to-node path = word prefix','isEndOfWord flag marks complete words','Shared prefixes reduce storage','Named from "reTRIEval"']],
              ['Slide 5 — Trie Node & Structure (Diagram)',['TrieNode { children: Map, isEndOfWord: bool }','Example: "cat", "car", "card"','Nodes: root → c → a → t, r → d','3 words, only 5 unique nodes','Linear: 3 separate arrays; Trie: 5 shared nodes']],
              ['Slide 6 — Core Operations',['Insert(word): O(L) — create path char by char','Search(word): O(L) — traverse, check isEndOfWord','StartsWith(prefix): O(L) — verify prefix path exists','All operations: time independent of dictionary size']],
              ['Slide 7 — Spell-Check Workflow',['1. Tokenise text → word list with positions','2. Normalise (lowercase)','3. Search each word in Trie','4. Flag missing words as errors','5. Generate Levenshtein-ranked suggestions']],
              ['Slide 8 — Suggestion Engine',['Levenshtein Edit Distance algorithm','Operations: insert, delete, substitute','Dynamic programming: O(m×n) matrix','Threshold: words within 2 edits are candidates','Sort by distance → return top 5']],
              ['Slide 9 — Complexity Analysis',['Insert/Search/Prefix: O(L) time, O(L)/O(1) space','SpellCheck(text): O(W×L)','Suggestion Gen: O(D×L²)','Key: L is bounded (~45 max), N is not','Trie beats linear search by factor of N']],
              ['Slide 10 — Features Demonstrated',['Real-time red highlighting of errors','Click-to-correct with suggestion panel','Accuracy meter with color coding','Error pattern analysis','Downloadable .txt Validation Report']],
              ['Slide 11 — Advantages & Limitations',['+ O(L) lookup for any dictionary size','+ Natural prefix/autocomplete support','+ Deterministic, no hash collisions','— Higher memory than sorted array','— Context-unaware (there vs their)','— Suggestion gen is O(D×L²)']],
              ['Slide 12 — Future Work & Conclusion',['DAWG for 50–80% memory reduction','Damerau–Levenshtein for transpositions','ML-based contextual suggestions','Multilingual + grammar checking','Conclusion: Trie is ideal for scalable, real-time spell checking']],
            ].map(([title, points]) => (
              <div key={title as string} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
                <h4 className="font-bold text-blue-800 mb-3">{title as string}</h4>
                <ul className="space-y-1 ml-2">
                  {(points as string[]).map((p, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-start gap-2"><div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">Digital Spell Checker — B.Tech Academic Documentation</p>
          <p className="text-xs text-slate-400 mt-1">Trie Data Structure · O(L) Complexity · Levenshtein Suggestions</p>
        </div>
      </footer>
    </div>
  );
}

