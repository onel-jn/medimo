import { useEffect } from 'react';
import { useRoute } from './lib/router.js';
import { useIsDark } from './lib/theme.js';
import { TabBar, Toaster } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import Chapter from './pages/Chapter.jsx';
import { Exam, Review, Search, Settings, Wrong } from './pages/Others.jsx';

export default function App() {
  const route = useRoute();
  const dark = useIsDark();
  useEffect(() => {
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
  }, [dark]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.join('/')]);

  const [r, a, b] = route;
  let page;
  let showTab = true;
  if (r === 'ch') {
    page = <Chapter id={a} mode={b} />;
    showTab = !b;
  } else if (r === 'review') page = <Review />;
  else if (r === 'wrong') page = <Wrong />;
  else if (r === 'exam') page = <Exam />;
  else if (r === 'search') page = <Search />;
  else if (r === 'settings') page = <Settings />;
  else page = <Home />;

  return (
    <>
      <div className="backdrop" />
      <div className={'frame ' + (showTab ? 'with-tab' : '')}>
        {page}
        {showTab && <TabBar />}
        <Toaster />
      </div>
    </>
  );
}
