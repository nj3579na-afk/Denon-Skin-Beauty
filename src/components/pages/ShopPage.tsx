import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Product } from '../../types';
import { SlidersHorizontal, Grid, List, Search, X } from 'lucide-react';

interface ShopPageProps {
  onQuickView: (product: Product) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ onQuickView }) => {
  const { products, selectedCategory, setSelectedCategory } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkinType, setSelectedSkinType] = useState<string>('all');
  const [selectedConcern, setSelectedConcern] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['all', 'Serums & Elixirs', 'Moisturizers', 'Face Oils & Treatments', 'Cleansers', 'Eye Care', 'Masks & Sets'];
  const skinTypes = ['all', 'Combination', 'Dry', 'Oily', 'Sensitive', 'Normal', 'Mature'];
  const concerns = ['all', 'Anti-Aging', 'Fine Lines', 'Dullness', 'Dehydration', 'Loss of Firmness', 'Dark Circles'];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchSkin = selectedSkinType === 'all' || p.skinType.includes(selectedSkinType);
      const matchConcern = selectedConcern === 'all' || p.concerns.includes(selectedConcern);
      const matchSearch = searchQuery.trim() === '' || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSkin && matchConcern && matchSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.retailPrice - b.retailPrice;
      if (sortBy === 'price-desc') return b.retailPrice - a.retailPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return 0;
    });
  }, [products, selectedCategory, selectedSkinType, selectedConcern, searchQuery, sortBy]);

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2 border-b border-[#EBE6DF] pb-6">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Full Swiss Catalog</span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#121212]">DENON Skincare Catalog</h1>
          <p className="text-stone-500 text-xs font-light max-w-md mx-auto">Discover bio-gold elixirs, velvet stem cell moisturizers, and cellular oils.</p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white border border-[#EBE6DF] p-4 rounded-2xl shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center">
            
            {/* Search input */}
            <div className="relative w-full lg:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formulas or ingredients..."
                className="w-full bg-[#F9F8F6] border border-[#EBE6DF] focus:border-[#C5A059] rounded-xl pl-9 pr-4 py-2 text-xs text-stone-900 outline-none"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            </div>

            {/* Select Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto text-xs">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2 font-semibold text-stone-800 outline-none"
              >
                {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
              </select>

              <select
                value={selectedSkinType}
                onChange={(e) => setSelectedSkinType(e.target.value)}
                className="bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2 font-semibold text-stone-800 outline-none"
              >
                {skinTypes.map(s => <option key={s} value={s}>{s === 'all' ? 'All Skin Types' : s}</option>)}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-3 py-2 font-semibold text-stone-800 outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">New Releases</option>
              </select>

              <div className="flex border border-[#EBE6DF] rounded-xl overflow-hidden bg-[#F9F8F6]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-[#121212] text-white' : 'text-stone-600'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-[#121212] text-white' : 'text-stone-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid / List View */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#EBE6DF] rounded-2xl p-12 text-center space-y-3">
            <p className="text-sm text-stone-500 italic">No DENON products match your selected filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSkinType('all');
                setSelectedConcern('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#121212] text-white rounded-xl text-xs font-bold uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6' : 'space-y-4'}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
