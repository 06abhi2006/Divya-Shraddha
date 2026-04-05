import { useEffect, useState } from 'react';
import { productsList } from '../data/products';
import { Product } from '../types/product';
import ProductCard from '../components/ProductCard';

interface CategoryPageProps {
  category: string;
  title: string;
  description: string;
  subcategories?: string[];
}

export default function CategoryPage({
  category,
  title,
  description,
  subcategories,
}: CategoryPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');

  useEffect(() => {
    fetchProducts();
  }, [category, selectedSubcategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let filtered = productsList.filter(p => p.category === category);

      if (selectedSubcategory !== 'all') {
        filtered = filtered.filter(p => p.subcategory === selectedSubcategory);
      }

      await new Promise(resolve => setTimeout(resolve, 300));
      setProducts(filtered);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
          {title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">{description}</p>
      </div>

      {subcategories && subcategories.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setSelectedSubcategory('all')}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              selectedSubcategory === 'all'
                ? 'bg-orange-600 text-white shadow-lg'
                : 'bg-white text-orange-800 border-2 border-orange-200 hover:border-orange-400'
            }`}
          >
            All
          </button>
          {subcategories.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubcategory(sub)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedSubcategory === sub
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-white text-orange-800 border-2 border-orange-200 hover:border-orange-400'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">No products available in this category yet.</p>
          <p className="text-gray-500 mt-2">Please check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
