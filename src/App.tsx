import { useEffect, type ReactNode } from 'react';
import { Router, useRouter, Link } from './lib/router';
import { metaFor } from './routes';
import { Header, Footer } from './components/Layout';
import { NEIGHBORHOODS } from './data/neighborhoods';
import { Home } from './pages/Home';
import { Hoods, Hood } from './pages/Hoods';
import { HallPage } from './pages/HallPage';
import { Charter } from './pages/Charter';
import { Join } from './pages/Join';
import { Program } from './pages/Program';
import { Housing } from './pages/Housing';
import { Voting } from './pages/Voting';
import { Budget } from './pages/Budget';
import { Timeline } from './pages/Timeline';
import { Docs, About, Privacy } from './pages/Info';
import { PageHead } from './components/ui';

const PAGES: Record<string, () => ReactNode> = {
  '/': Home, '/mahalleler': Hoods, '/kongre-salonu': HallPage, '/kurucu-metin': Charter, '/katilim': Join, '/kent-programi': Program,
  '/konut-dosyasi': Housing, '/oylama': Voting, '/butce': Budget, '/takvim': Timeline, '/belgeler': Docs, '/hakkinda': About, '/gizlilik': Privacy,
};

function Page() {
  const { path } = useRouter();
  useEffect(() => { document.title = metaFor(path).title; }, [path]);
  const hood = NEIGHBORHOODS.find((n) => path === `/mahalleler/${n.id}`);
  if (hood) return <Hood key={hood.id} n={hood} />;
  const P = PAGES[path];
  if (P) return <P />;
  return <PageHead title="Bu sayfa bulunamadı">Adres değişmiş ya da yanlış yazılmış olabilir. <Link to="/" className="link">Ana sayfaya dönün</Link> veya üstteki arama düğmesini kullanın.</PageHead>;
}

export default function App({ path }: { path: string }) {
  return (
    <Router initial={path}>
      <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">İçeriğe geç</a>
      <Header />
      <main id="icerik" tabIndex={-1} className="outline-none"><Page /></main>
      <Footer />
    </Router>
  );
}
