import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Package, Search, LayoutGrid, List, Sparkles, Globe, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getProducts, deleteProduct } from '@/lib/productStore';
import { seedIfEmpty } from '@/lib/seedProducts';
import { toast } from 'sonner';
import ProductCard from '@/components/catalog/ProductCard';
import { calculateQualityScore } from '@/lib/aiServices';

export default function Catalog() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    seedIfEmpty();
    setProducts(getProducts());
  }, []);

  const filtered = products.filter(p =>
    (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.category || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (product) => {
    navigate(`/create?edit=${product.id}`);
  };

  const handleDelete = (id) => {
    const updated = deleteProduct(id);
    setProducts(updated);
    toast.success('Product deleted');
  };

  const totalProducts = products.length;
  const avgScore = totalProducts > 0
    ? Math.round(products.reduce((s, p) => s + calculateQualityScore(p).score, 0) / totalProducts)
    : 0;
  const totalLanguages = new Set(products.flatMap(p => Object.keys(p.translations || {}))).size;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary/5 via-orange-50 to-amber-50 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center shadow-lg shadow-primary/20">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Product Catalog</h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                  AI-Powered Bharat Seller Platform
                </p>
              </div>
            </div>
            <Button
              onClick={() => navigate('/create')}
              className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 shadow-lg shadow-primary/20 gap-2"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Listing</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            <StatCard icon={Package} label="Products" value={totalProducts} color="from-primary/10 to-orange-100" />
            <StatCard icon={TrendingUp} label="Avg Score" value={`${avgScore}/100`} color="from-green-50 to-emerald-100" />
            <StatCard icon={Globe} label="Languages" value={totalLanguages} color="from-blue-50 to-indigo-100" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="pl-10 h-11 bg-card"
          />
        </div>

        {/* Products Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <EmptyState onCreateNew={() => navigate('/create')} />
        )}
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-xl p-3 border border-border/30`}>
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className="text-lg font-bold mt-1">{value}</p>
    </div>
  );
}

function EmptyState({ onCreateNew }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/10 to-orange-100 flex items-center justify-center mb-4">
        <Sparkles className="w-10 h-10 text-primary" />
      </div>
      <h3 className="text-lg font-bold">No products yet</h3>
      <p className="text-sm text-muted-foreground mt-1 max-w-xs">
        Create your first AI-powered multilingual product listing
      </p>
      <Button
        onClick={onCreateNew}
        className="mt-4 bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 gap-2"
      >
        <Plus className="w-4 h-4" />
        Create First Listing
      </Button>
    </div>
  );
}