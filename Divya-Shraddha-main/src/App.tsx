import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Murtis from './pages/Murtis';
import PoojaThali from './pages/PoojaThali';
import DiyaSets from './pages/DiyaSets';
import Agarbatti from './pages/Agarbatti';
import SearchResults from './pages/SearchResults';

function AppContent() {
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex flex-col">
      <Header onSearch={handleSearch} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/murtis" element={<Murtis />} />
          <Route path="/pooja-thali" element={<PoojaThali />} />
          <Route path="/diya-sets" element={<DiyaSets />} />
          <Route path="/agarbatti" element={<Agarbatti />} />
          <Route path="/search" element={<SearchResults />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
