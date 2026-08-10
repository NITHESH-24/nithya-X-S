import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/common/Navbar';
import { FiSearch, FiShoppingCart, FiStar } from 'react-icons/fi';
import productPlaceholder from '../../assets/product-placeholder.svg';
import api from '../../utils/api';

// Sample product data (will be replaced with API data)
const sampleProducts = [
  {
    id: 1,
    name: 'Premium Ballpoint Pen',
    brand: 'Parker',
    price: 99,
    quantity: 100,
    category: 'stationery',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    reviews: 23
  },
  {
    id: 2,
    name: 'A4 Printer Paper (500 sheets)',
    brand: 'JK Copier',
    price: 299,
    quantity: 50,
    category: 'stationery',
    image: 'https://stationers.pk/cdn/shop/products/Packof5PaperRim_A4PaperRim70gm_DoubleAPaperReam_OriginalPaperReamA470gm_AAPaperRim_4.jpg?v=1677751846',
    rating: 4.8,
    reviews: 45
  },
  {
    id: 3,
    name: 'Oxford Notebook A4',
    brand: 'Oxford',
    price: 199,
    quantity: 40,
    category: 'stationery',
    image: 'https://www.staples-3p.com/s7/is/image/Staples/sp160878806_sc7?hei=800&wid=800',
    rating: 4.3,
    reviews: 18
  },
  {
    id: 4,
    name: 'Pilot Gel Pen (Pack of 5)',
    brand: 'Pilot',
    price: 249,
    quantity: 25,
    category: 'stationery',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviews: 34
  },
  {
    id: 5,
    name: 'Post-it Notes (Pack of 3)',
    brand: '3M',
    price: 129,
    quantity: 35,
    category: 'office-supplies',
    image: 'https://content.etilize.com/Original/1045600551.jpg',
    rating: 4.2,
    reviews: 29
  },
  {
    id: 6,
    name: 'USB Flash Drive 64GB',
    brand: 'SanDisk',
    price: 599,
    quantity: 10,
    category: 'technology',
    image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 56
  }
];

const catalogueImages = {
  'Premium Ballpoint Pen': 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80',
  'A4 Printer Paper (500 sheets)': 'https://stationers.pk/cdn/shop/products/Packof5PaperRim_A4PaperRim70gm_DoubleAPaperReam_OriginalPaperReamA470gm_AAPaperRim_4.jpg?v=1677751846',
  'Oxford Notebook A4': 'https://www.staples-3p.com/s7/is/image/Staples/sp160878806_sc7?hei=800&wid=800',
  'Pilot Gel Pen (Pack of 5)': 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80',
  'Post-it Notes (Pack of 3)': 'https://content.etilize.com/Original/1045600551.jpg',
  'USB Flash Drive 64GB': 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=80'
};

const StationerySection = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState(sampleProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'stationery', 'office-supplies', 'technology', 'art-supplies'];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await api.get('/products');
        if (response.data.products?.length) {
          setProducts(response.data.products.map((product) => ({
            ...product,
            id: product._id,
            image: catalogueImages[product.name] || product.images?.[0] || productPlaceholder,
            rating: product.rating || 4.5,
            reviews: product.reviews || 0
          })));
        }
      } catch {
        // Keep the browseable fallback catalogue when the API is unavailable.
      }
    };
    loadProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      productId: product._id || product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Stationery Store</h1>
              <p className="text-gray-400 mt-1">Browse and order stationery items</p>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-glass pl-10"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl transition-all capitalize
                  ${selectedCategory === category 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                    : 'glass-card-dark text-gray-300 hover:text-white'}`}
              >
                {category === 'all' ? 'All Items' : category.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                className="glass-card overflow-hidden group"
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = productPlaceholder;
                    }}
                  />
                  {product.quantity <= 5 && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      Low Stock
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-semibold text-lg line-clamp-1">{product.name}</h3>
                    <span className="text-purple-400 font-bold">₹{product.price}</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-2">{product.brand}</p>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center text-yellow-400">
                      <FiStar className="fill-current" />
                      <span className="ml-1 text-sm">{product.rating}</span>
                    </div>
                    <span className="text-gray-400 text-sm">({product.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      {product.quantity} in stock
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn-primary text-sm px-4 py-2 flex items-center gap-2"
                    >
                      <FiShoppingCart />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No products found</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default StationerySection;
