import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'Home', path: '/' },
    { name: 'Murtis', path: '/murtis' },
    { name: 'Pooja Thali', path: '/pooja-thali' },
    { name: 'Diya Sets', path: '/diya-sets' },
    { name: 'Agarbatti', path: '/agarbatti' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="bg-gradient-to-r from-orange-50 to-amber-50 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2">
            <ShoppingBag className="w-8 h-8 text-orange-600" />
            <div>
              <h1 className="text-2xl font-bold text-orange-800" style={{ fontFamily: 'Georgia, serif' }}>
                Divya Shraddha
              </h1>
              <p className="text-xs text-orange-600">Divine Temple Essentials</p>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 border-2 border-orange-200 rounded-full focus:outline-none focus:border-orange-400 transition-colors"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-orange-400" />
            </div>
          </form>
        </div>

        <nav className="flex items-center space-x-1 overflow-x-auto pb-3">
          {categories.map((category) => (
            <Link
              key={category.path}
              to={category.path}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                location.pathname === category.path
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-orange-800 hover:bg-orange-100'
              }`}
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
