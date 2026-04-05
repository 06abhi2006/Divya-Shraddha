import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsList } from '../data/products';
import { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      const filtered = productsList.filter(p => p.in_stock).slice(0, 8);
      await new Promise(resolve => setTimeout(resolve, 300));
      setFeaturedProducts(filtered);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    {
      name: 'Murtis',
      path: '/murtis',
      image: 'https://images.pexels.com/photos/7298387/pexels-photo-7298387.jpeg',
      description: 'Divine Idols & Sculptures',
    },
    {
      name: 'Pooja Thali',
      path: '/pooja-thali',
      image: 'https://images.pexels.com/photos/6387873/pexels-photo-6387873.jpeg',
      description: 'Festive Thali Sets',
    },
    {
      name: 'Diya Sets',
      path: '/diya-sets',
      image: 'https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg',
      description: 'Traditional & Decorative Diyas',
    },
    {
      name: 'Agarbatti',
      path: '/agarbatti',
      image: 'https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg',
      description: 'Aromatic Incense Sticks',
    },
  ];

  return (
    <div>
      <section
        className="relative bg-gradient-to-r from-orange-600 to-amber-600 text-white py-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(234, 88, 12, 0.9), rgba(217, 119, 6, 0.9)), url(https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Welcome to Divya Shraddha
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            Your One-Stop Destination for Divine Temple Essentials
          </p>
          <div className="flex items-center justify-center space-x-2 text-lg">
            <Sparkles className="w-6 h-6" />
            <span>Authentic • Premium • Blessed</span>
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-orange-800" style={{ fontFamily: 'Georgia, serif' }}>
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.path}
              to={category.path}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-square">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70 group-hover:opacity-80 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm text-gray-200">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-orange-50 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-orange-800" style={{ fontFamily: 'Georgia, serif' }}>
            Featured Products
          </h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading products...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
