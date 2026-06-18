import { useState } from 'react';
import SpellCheckerView from './components/SpellCheckerView';
import DocsView from './components/DocsView';

type View = 'app' | 'docs';

function App() {
  const [view, setView] = useState<View>('app');
  return view === 'docs'
    ? <DocsView onBack={() => setView('app')} />
    : <SpellCheckerView onOpenDocs={() => setView('docs')} />;
}

export default App;
