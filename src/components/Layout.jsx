import { Outlet, Link } from 'react-router';
import { Database, Search } from 'lucide-react';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <header className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors">
              <Database className="w-8 h-8" />
              <span className="font-bold text-2xl tracking-tight">Pokédex SPA</span>
            </Link>
            
            <nav className="flex space-x-4">
              <Link 
                to="/" 
                className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
              >
                Inicio
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="glass mt-auto py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
          <p>Pokédex SPA © {new Date().getFullYear()} - By Cesia Barrientos</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
