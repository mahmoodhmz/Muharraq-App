'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { products } from '@/data/store';
import type { ProductCategory } from '@/data/store';

const categories: { key: ProductCategory; emoji: string }[] = [
  { key: 'jerseys', emoji: '👕' },
  { key: 'training', emoji: '🎽' },
  { key: 'accessories', emoji: '🧢' },
  { key: 'limited', emoji: '⭐' },
];

export default function StorePage() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('jerseys');
  const [cartCount, setCartCount] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});
  const [addedToCart, setAddedToCart] = useState<number | null>(null);

  const filteredProducts = products.filter(p => p.category === activeCategory);

  const handleAddToCart = (productId: number) => {
    setCartCount(prev => prev + 1);
    setAddedToCart(productId);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  return (
    <div className="min-h-screen bg-club-gray">
      {/* Hero */}
      <div className="bg-club-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-black text-white mb-2">{t.pages.store}</h1>
              <p className="text-gray-400">متجر النادي الرسمي · Official Club Store</p>
            </div>
            <div className="bg-club-red rounded-xl px-4 py-3 text-white text-center">
              <p className="text-2xl font-black">{cartCount}</p>
              <p className="text-xs font-bold opacity-80">{t.common.cart}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map(({ key, emoji }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm transition-all ${
                activeCategory === key
                  ? 'bg-club-red text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>{emoji}</span>
              {t.store.categories[key]}
            </button>
          ))}
        </div>

        {/* Featured Products Banner */}
        {activeCategory === 'jerseys' && (
          <div className="bg-club-black rounded-2xl p-6 mb-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-club-red/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <span className="bg-club-red text-white text-xs font-black px-3 py-1 rounded-full uppercase">New Season</span>
              <h2 className="text-2xl font-black text-white mt-3 mb-2">2023/24 Kit Collection</h2>
              <p className="text-gray-400 text-sm mb-4">Get the official Muharraq Club jerseys for the new season</p>
              <p className="text-club-red font-black text-xl">From 18.000 BHD</p>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 lg:gap-6">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              {/* Product Image */}
              <div
                className="h-40 flex items-center justify-center relative"
                style={{ backgroundColor: product.bgColor }}
              >
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {product.isOnSale && (
                    <span className="bg-yellow-500 text-white text-xs font-black px-2 py-0.5 rounded">
                      {t.store.sale}
                    </span>
                  )}
                  {product.isNew && (
                    <span className="bg-green-500 text-white text-xs font-black px-2 py-0.5 rounded">
                      {t.store.new}
                    </span>
                  )}
                  {product.isFeatured && !product.isNew && !product.isOnSale && (
                    <span className="bg-club-red text-white text-xs font-black px-2 py-0.5 rounded">
                      ⭐
                    </span>
                  )}
                </div>

                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full mx-auto flex items-center justify-center text-white/50 text-3xl mb-1">
                    {categories.find(c => c.key === product.category)?.emoji || '🛍️'}
                  </div>
                  <p className="text-white/80 text-xs font-bold uppercase tracking-wide">
                    {product.season || 'MC'}
                  </p>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-3">
                <p className="font-bold text-club-black text-sm leading-tight mb-2 line-clamp-2">
                  {language === 'ar' ? product.nameAr : product.name}
                </p>

                {/* Size Selector */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSizes(prev => ({ ...prev, [product.id]: size }))}
                        className={`w-8 h-7 text-xs font-bold rounded border transition-all ${
                          selectedSizes[product.id] === size
                            ? 'bg-club-red text-white border-club-red'
                            : 'border-gray-200 text-gray-500 hover:border-club-red'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-black text-club-black text-lg">
                    {product.price.toFixed(3)}
                  </span>
                  <span className="text-gray-400 text-xs">{t.store.currency}</span>
                  {product.originalPrice && (
                    <span className="text-gray-400 text-xs line-through">
                      {product.originalPrice.toFixed(3)}
                    </span>
                  )}
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => handleAddToCart(product.id)}
                  className={`w-full py-2 rounded-lg text-sm font-bold transition-all ${
                    addedToCart === product.id
                      ? 'bg-green-500 text-white'
                      : 'bg-club-red text-white hover:bg-club-darkred'
                  }`}
                >
                  {addedToCart === product.id ? '✓ Added!' : t.common.addToCart}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
