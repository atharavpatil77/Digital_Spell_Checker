import React, { useState, useCallback, useEffect, useRef } from 'react';
import { SpellChecker, ValidationReport, WordResult } from '../lib/SpellChecker';
import ENGLISH_DICTIONARY from '../lib/dictionary';
import {
  FileText, CheckCircle, XCircle, Lightbulb, BarChart3, Clock,
  BookOpen, Sparkles, RefreshCw, Download, ChevronRight,
  AlertCircle, TrendingUp, Hash, Type, Zap, Database, Check, X, BookOpenCheck,
} from 'lucide-react';

const checker = new SpellChecker();

interface Props {
  onOpenDocs: () => void;
}

export default function SpellCheckerView({ onOpenDocs }: Props) {
  const [text, setText] = useState('');
  const [report, setReport] = useState<ValidationReport | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [ready, setReady] = useState(false);
  const [selectedWord, setSelectedWord] = useState<WordResult | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'report'>('editor');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTimeout(() => {
      checker.loadDictionary(ENGLISH_DICTIONARY);
      setReady(true);
    }, 80);
  }, []);

  const handleCheck = useCallback(() => {
    if (!text.trim()) return;
    setIsChecking(true);
    setTimeout(() => {
      const r = checker.generateReport(text);
      setReport(r);
      setIsChecking(false);
      setActiveTab('report');
      setSelectedWord(null);
    }, 50);
  }, [text]);

  const handleWordClick = useCallback((result: WordResult, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!result.isCorrect) setSelectedWord(result);
  }, []);

  const applySuggestion = useCallback((suggestion: string) => {
    if (!selectedWord) return;
    const newText = text.slice(0, selectedWord.position.start) + suggestion + text.slice(selectedWord.position.end);
    setText(newText);
    setSelectedWord(null);
    setTimeout(() => {
      const r = checker.generateReport(newText);
      setReport(r);
    }, 50);
  }, [selectedWord, text]);

  const clear = useCallback(() => {
    setText(''); setReport(null); setSelectedWord(null); setActiveTab('editor');
  }, []);

  const downloadReport = useCallback(() => {
    if (!report) return;
    const lines = [
      '='.repeat(60), 'WORD VALIDATION REPORT', '='.repeat(60), '',
      `Generated: ${report.timestamp.toLocaleString()}`,
      `Processing Time: ${report.processingTime.toFixed(2)}ms`, '',
      '-'.repeat(60), 'SUMMARY', '-'.repeat(60),
      `Total Words: ${report.totalWords}`,
      `Correct: ${report.correctWords}`,
      `Misspelled: ${report.incorrectWords}`,
      `Accuracy: ${report.accuracy.toFixed(2)}%`, '',
      '-'.repeat(60), 'MISSPELLED WORDS', '-'.repeat(60),
      ...report.uniqueErrors.map(w => `  - ${w}`), '',
      '-'.repeat(60), 'WORD BY WORD ANALYSIS', '-'.repeat(60),
      'Word'.padEnd(20) + 'Status'.padEnd(15) + 'Suggestions',
      '-'.repeat(60),
      ...report.results.map(r =>
        r.word.padEnd(20) + (r.isCorrect ? 'Correct' : 'Misspelled').padEnd(15) + (r.suggestions.slice(0,3).join(', ') || '-')
      ),
      '', '='.repeat(60), 'END OF REPORT', '='.repeat(60),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `spell-report-${new Date().toISOString().slice(0,10)}.txt`; a.click();
    URL.revokeObjectURL(url);
  }, [report]);

  const stats = checker.getStats();
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/25">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Digital Spell Checker</h1>
                <p className="text-xs text-slate-500">Powered by Trie Data Structure — O(L) lookup</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-3 bg-slate-100 rounded-full px-4 py-2">
                <Database className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">{ready ? `${stats.totalWords.toLocaleString()} words` : 'Loading...'}</span>
                <div className="w-px h-4 bg-slate-300" />
                <Zap className="w-4 h-4 text-amber-500" />
                <span className="text-sm text-slate-600">O(L) lookup</span>
              </div>
              {ready && <div className="flex items-center gap-1.5 text-emerald-600"><Check className="w-4 h-4" /><span className="text-sm font-medium">Ready</span></div>}
              <button
                onClick={onOpenDocs}
                className="flex items-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
              >
                <BookOpenCheck className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:inline">Project Docs</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all text-sm ${activeTab === 'editor' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            <Type className="w-4 h-4" />Editor
          </button>
          <button
            onClick={() => setActiveTab('report')}
            disabled={!report}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all text-sm ${activeTab === 'report' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' : 'bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed'}`}
          >
            <BarChart3 className="w-4 h-4" />
            Validation Report
            {report && report.incorrectWords > 0 && (
              <span className="ml-1 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{report.incorrectWords}</span>
            )}
          </button>
        </div>

        {activeTab === 'editor' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Editor panel */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <FileText className="w-5 h-5 text-slate-400" />Text Editor
                  </div>
                  <button onClick={clear} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-6">
                  <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Type or paste your text here to check spelling accuracy...&#10;&#10;Example: The quik brown fox jumps ovver the lazyy dog."
                    className="w-full h-64 resize-none focus:outline-none text-slate-700 placeholder-slate-400 text-base leading-relaxed bg-transparent"
                  />
                </div>
                <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-100">
                  <span className="text-sm text-slate-400">{wordCount} words · {text.length} chars</span>
                  <button
                    onClick={handleCheck}
                    disabled={!text.trim() || isChecking || !ready}
                    className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isChecking ? <><RefreshCw className="w-4 h-4 animate-spin" />Checking...</> : <><Sparkles className="w-4 h-4" />Check Spelling</>}
                  </button>
                </div>
              </div>

              {/* How to use */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg"><Lightbulb className="w-5 h-5 text-blue-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">How to Use</h3>
                    <ul className="text-sm text-slate-600 space-y-1">
                      {['Type or paste text in the editor', 'Click "Check Spelling" to analyse', 'Misspelled words are highlighted in red', 'Click a red word to see correction suggestions', 'Click a suggestion to apply the fix instantly'].map((t, i) => (
                        <li key={i} className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0" />{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Suggestion panel */}
              <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-amber-50/50">
                  <div className="flex items-center gap-2 font-medium text-slate-700">
                    <Lightbulb className="w-5 h-5 text-amber-500" />Suggestions
                  </div>
                </div>
                <div className="p-6">
                  {selectedWord ? (
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Selected word</p>
                      <p className="text-lg font-semibold text-red-500 mb-4">{selectedWord.word}</p>
                      {selectedWord.suggestions.length > 0 ? (
                        <div>
                          <p className="text-xs text-slate-400 mb-2">Did you mean:</p>
                          <div className="space-y-2">
                            {selectedWord.suggestions.map((s, i) => (
                              <button key={i} onClick={() => applySuggestion(s)}
                                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-colors group flex items-center justify-between"
                              >
                                <span className="font-medium">{s}</span>
                                <CheckCircle className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : <p className="text-sm text-slate-400">No suggestions found.</p>}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <AlertCircle className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                      <p className="text-slate-400 text-sm">Check spelling first, then click any red word to see suggestions.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick stats */}
              {report && (
                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 p-6">
                  <h3 className="font-semibold text-slate-700 flex items-center gap-2 mb-4"><TrendingUp className="w-4 h-4 text-green-500" />Quick Stats</h3>
                  {[
                    { label: 'Accuracy', val: `${report.accuracy.toFixed(1)}%`, color: report.accuracy >= 90 ? 'text-green-500' : report.accuracy >= 70 ? 'text-amber-500' : 'text-red-500' },
                    { label: 'Correct', val: report.correctWords, color: 'text-green-600' },
                    { label: 'Errors', val: report.incorrectWords, color: 'text-red-500' },
                    { label: 'Time', val: `${report.processingTime.toFixed(1)}ms`, color: 'text-blue-500' },
                  ].map(({ label, val, color }) => (
                    <div key={label} className="flex items-center justify-between py-1.5">
                      <span className="text-slate-500 text-sm">{label}</span>
                      <span className={`font-bold ${color}`}>{val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'report' && report && (
          <div className="space-y-6">
            {/* Summary cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <Hash className="w-5 h-5 text-blue-500" />, label: 'Total Words', val: report.totalWords, color: 'text-slate-800' },
                { icon: <CheckCircle className="w-5 h-5 text-green-500" />, label: 'Correct', val: report.correctWords, color: 'text-green-600' },
                { icon: <XCircle className="w-5 h-5 text-red-500" />, label: 'Misspelled', val: report.incorrectWords, color: 'text-red-500' },
                { icon: <Clock className="w-5 h-5 text-purple-500" />, label: 'Processing', val: `${report.processingTime.toFixed(1)}ms`, color: 'text-slate-800' },
              ].map(({ icon, label, val, color }) => (
                <div key={label} className="bg-white rounded-2xl p-5 shadow-xl shadow-slate-200/50 border border-slate-200">
                  <div className="flex items-center gap-2 mb-2 text-sm text-slate-500">{icon}{label}</div>
                  <p className={`text-3xl font-bold ${color}`}>{val}</p>
                </div>
              ))}
            </div>

            {/* Accuracy bar */}
            <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-700 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-500" />Spelling Accuracy</h3>
                <button onClick={downloadReport} className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-600 transition-colors">
                  <Download className="w-4 h-4" />Download Report
                </button>
              </div>
              <div className="h-6 bg-slate-100 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-full rounded-full transition-all ${report.accuracy >= 90 ? 'bg-gradient-to-r from-green-400 to-green-500' : report.accuracy >= 70 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-red-400 to-red-500'}`}
                  style={{ width: `${report.accuracy}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Accuracy: <strong>{report.accuracy.toFixed(1)}%</strong></span>
                <span>{report.totalWords} words checked</span>
              </div>
            </div>

            {/* Highlighted text */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2 font-semibold text-slate-700">
                <FileText className="w-5 h-5 text-slate-400" />Analyzed Text
                <span className="text-xs text-slate-400 font-normal ml-2">Click red words for suggestions</span>
              </div>
              <div className="p-6 text-base leading-loose">
                {renderHighlighted(text, report.results, handleWordClick)}
              </div>
            </div>

            {/* Errors + patterns */}
            {report.incorrectWords > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-red-50 bg-red-50/50 flex items-center gap-2 font-semibold text-slate-700">
                    <XCircle className="w-5 h-5 text-red-500" />Misspelled Words
                  </div>
                  <div className="p-6 space-y-2">
                    {report.uniqueErrors.map((w, i) => (
                      <div key={i} className="flex items-center justify-between px-4 py-2.5 bg-red-50 rounded-xl">
                        <span className="font-medium text-red-600">{w}</span>
                        <span className="text-xs text-slate-400">{report.results.filter(r => r.word.toLowerCase() === w).length}×</span>
                      </div>
                    ))}
                  </div>
                </div>
                {report.errorPatterns.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-amber-50 bg-amber-50/50 flex items-center gap-2 font-semibold text-slate-700">
                      <TrendingUp className="w-5 h-5 text-amber-500" />Error Patterns
                    </div>
                    <div className="p-6 space-y-3">
                      {report.errorPatterns.map((p, i) => (
                        <div key={i} className="p-4 bg-slate-50 rounded-xl">
                          <div className="flex justify-between mb-1">
                            <span className="font-medium text-slate-700 text-sm">{p.pattern}</span>
                            <span className="text-xs text-slate-400">{p.count} words</span>
                          </div>
                          <p className="text-xs text-slate-400">Examples: {p.examples.join(', ')}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 font-semibold text-slate-700">Word by Word Analysis</div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-3 text-left">Word</th>
                      <th className="px-6 py-3 text-left">Status</th>
                      <th className="px-6 py-3 text-left">Top Suggestions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {report.results.slice(0, 60).map((r, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-6 py-3 font-medium text-sm" style={{ color: r.isCorrect ? '#374151' : '#ef4444' }}>{r.word}</td>
                        <td className="px-6 py-3">
                          {r.isCorrect
                            ? <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs"><CheckCircle className="w-3 h-3" />Correct</span>
                            : <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs"><XCircle className="w-3 h-3" />Misspelled</span>}
                        </td>
                        <td className="px-6 py-3 text-sm text-slate-500">{r.suggestions.slice(0,3).join(', ') || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500 font-medium">Digital Spell Checker — Trie Data Structure</p>
          <p className="text-xs text-slate-400 mt-1">Time Complexity: O(L) insert / search / prefix · B.Tech Academic Project</p>
        </div>
      </footer>
    </div>
  );
}

function renderHighlighted(
  text: string,
  results: WordResult[],
  onClick: (r: WordResult, e: React.MouseEvent) => void
): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  for (const r of results) {
    if (r.position.start > last) nodes.push(<span key={`t${last}`}>{text.slice(last, r.position.start)}</span>);
    if (r.isCorrect) {
      nodes.push(<span key={`w${r.position.start}`} className="text-slate-700">{r.word}</span>);
    } else {
      nodes.push(
        <span
          key={`w${r.position.start}`}
          onClick={e => onClick(r, e)}
          className="text-red-500 bg-red-50 px-0.5 rounded cursor-pointer hover:bg-red-100 border-b-2 border-red-400 transition-colors select-none"
        >{r.word}</span>
      );
    }
    last = r.position.end;
  }
  if (last < text.length) nodes.push(<span key={`t${last}`}>{text.slice(last)}</span>);
  return nodes;
}
