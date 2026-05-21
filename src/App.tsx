import { useState, useEffect } from 'react';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/ui/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import Admin from './pages/Admin';

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    
    // Intercept clicks on internal links
    const handleLinkClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a');
      if (link && link.getAttribute('href')?.startsWith('/')) {
        e.preventDefault();
        const href = link.getAttribute('href')!;
        window.history.pushState({}, '', href);
        handleLocationChange();
      }
    };

    document.addEventListener('click', handleLinkClick);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  const renderPage = () => {
    switch (path) {
      case '/':
        return <Home />;
      case '/products':
        return <Products />;
      case '/admin':
        return <Admin />;
      default:
        return <Home />;
    }
  };

  return (
    <StoreProvider>
      <Layout>
        {renderPage()}
      </Layout>
    </StoreProvider>
  );
}

export default App;
