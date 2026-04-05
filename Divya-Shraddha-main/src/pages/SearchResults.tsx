import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsList } from '../data/products';
import { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      searchProducts();
    }
  }, [query]);

  const searchProducts = async () => {
    try {
      setLoading(true);
      const searchLower = query.toLowerCase();
      const filtered = productsList.filter(p => 
        p.name.toLowerCase().includes(searchLower) || 
        p.description.toLowerCase().includes(searchLower)
      );
      
      await new Promise(resolve => setTimeout(resolve, 300));
      setProducts(filtered);
    } catch (error) {
      console.error('Error searching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Search className="w-8 h-8 text-orange-600" />
          <h1 className="text-4xl font-bold text-orange-800" style={{ fontFamily: 'Georgia, serif' }}>
            Search Results
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          {query ? (
            <>
              Showing results for: <span className="font-semibold text-orange-800">"{query}"</span>
            </>
          ) : (
            'Enter a search query to find products'
          )}
        </p>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Searching...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">No products found matching your search.</p>
          <p className="text-gray-500 mt-2">Try different keywords or browse our categories.</p>
        </div>
      ) : (
        <>
          <p className="text-center text-gray-600 mb-8">
            Found {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
