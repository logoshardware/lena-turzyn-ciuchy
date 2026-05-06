'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Plus, Minus, Trash2, Truck, RotateCcw, ArrowRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'men' | 'women' | 'unisex';
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Signature Oversized Hoodie',
    price: 59,
    originalPrice: 79,
    category: 'unisex',
    image: 'https://picsum.photos/id/1015/600/800',
  },
  {
    id: 2,
    name: 'Relaxed Straight Jeans',
    price: 89,
    category: 'men',
    image: 'https://picsum.photos/id/201/600/800',
  },
  {
    id: 3,
    name: 'Linen Button-Up Shirt',
    price: 69,
    category: 'men',
    image: 'https://picsum.photos/id/1005/600/800',
  },
  {
    id: 4,
    name: 'Wide-Leg Cargo Pants',
    price: 75,
    originalPrice: 95,
    category: 'unisex',
    image: 'https://picsum.photos/id/133/600/800',
  },
  {
    id: 5,
    name: 'Ribbed Tank Dress',
    price: 45,
    category: 'women',
    image: 'https://picsum.photos/id/1009/600/800',
  },
  {
    id: 6,
    name: 'Classic Crewneck Sweatshirt',
    price: 49,
    category: 'women',
    image: 'https://picsum.photos/id/160/600/800',
  },
  {
    id: 7,
    name: 'Denim Trucker Jacket',
    price: 129,
    originalPrice: 159,
    category: 'unisex',
    image: 'https://picsum.photos/id/1003/600/800',
  },
  {
    id: 8,
    name: 'High-Waisted Mom Jeans',
    price: 85,
    category: 'women',
    image: 'https://picsum.photos/id/1016/600/800',
  },
  {
    id: 9,
    name: 'Merino Wool Beanie',
    price: 29,
    category: 'unisex',
    image: 'https://picsum.photos/id/866/600/800',
  },
  {
    id: 10,
    name: 'Oversized Oxford Shirt',
    price: 65,
    originalPrice: 89,
    category: 'men',
    image: 'https://picsum.photos/id/29/600/800',
  },
  {
    id: 11,
    name: 'Silk Slip Skirt',
    price: 55,
    category: 'women',
    image: 'https://picsum.photos/id/1006/600/800',
  },
  {
    id: 12,
    name: 'Heavyweight Boxy Tee',
    price: 35,
    category: 'unisex',
    image: 'https://picsum.photos/id/201/600/800',
  },
];

export default function ThreadlyApp() {
  const [currentCategory, setCurrentCategory] = useState<'all' | 'men' | 'women' | 'unisex' | 'sale'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Fake load animation
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      currentCategory === 'all' ||
      product.category === currentCategory ||
      (currentCategory === 'sale' && product.originalPrice !== undefined);

    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* NAVBAR */}
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-x-2">
              <div className="w-9 h-9 bg-rose-600 rounded-2xl flex items-center justify-center text-white text-3xl shadow-inner">
                👕
              </div>
              <h1 className="font-serif text-3xl font-bold tracking-tighter text-slate-900">
                threadly
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-x-8 text-sm font-medium">
              <button
                onClick={() => setCurrentCategory('all')}
                className={`flex items-center gap-x-1 hover:text-rose-600 ${currentCategory === 'all' ? 'text-rose-600' : 'text-slate-700'}`}
              >
                <span className="text-lg">👕</span> Shop All
              </button>
              <button
                onClick={() => setCurrentCategory('men')}
                className={`hover:text-rose-600 ${currentCategory === 'men' ? 'text-rose-600' : 'text-slate-700'}`}
              >
                Men
              </button>
              <button
                onClick={() => setCurrentCategory('women')}
                className={`hover:text-rose-600 ${currentCategory === 'women' ? 'text-rose-600' : 'text-slate-700'}`}
              >
                Women
              </button>
              <button
                onClick={() => setCurrentCategory('unisex')}
                className={`hover:text-rose-600 ${currentCategory === 'unisex' ? 'text-rose-600' : 'text-slate-700'}`}
              >
                Unisex
              </button>
              <button
                onClick={() => setCurrentCategory('sale')}
                className={`flex items-center gap-x-1 font-semibold ${currentCategory === 'sale' ? 'text-orange-500' : 'text-orange-500 hover:text-orange-600'}`}
              >
                🔥 Sale
              </button>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-x-5">
              {/* Search */}
              <div className="relative hidden sm:block w-72">
                <input
                  type="text"
                  placeholder="Search jackets, jeans, dresses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-100 border border-transparent focus:border-slate-300 focus:bg-white rounded-3xl px-5 py-3 text-sm outline-none pl-11"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              </div>

              {/* Cart Button */}
              <button
                onClick={toggleCart}
                className="relative flex items-center gap-x-2 hover:text-rose-600"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
                <span className="hidden md:block font-medium text-sm">Cart</span>
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden text-2xl text-slate-700"
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t py-6 px-6 bg-white">
              <div className="flex flex-col gap-y-6 text-base font-medium">
                <button
                  onClick={() => {
                    setCurrentCategory('all');
                    toggleMobileMenu();
                  }}
                  className="flex items-center gap-x-3"
                >
                  👕 Shop All
                </button>
                <button
                  onClick={() => {
                    setCurrentCategory('men');
                    toggleMobileMenu();
                  }}
                  className="flex items-center gap-x-3"
                >
                  Men
                </button>
                <button
                  onClick={() => {
                    setCurrentCategory('women');
                    toggleMobileMenu();
                  }}
                  className="flex items-center gap-x-3"
                >
                  Women
                </button>
                <button
                  onClick={() => {
                    setCurrentCategory('unisex');
                    toggleMobileMenu();
                  }}
                  className="flex items-center gap-x-3"
                >
                  Unisex
                </button>
                <button
                  onClick={() => {
                    setCurrentCategory('sale');
                    toggleMobileMenu();
                  }}
                  className="flex items-center gap-x-3 text-orange-500"
                >
                  🔥 Sale
                </button>

                <div className="pt-6 border-t">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-slate-100 border border-transparent focus:border-slate-300 rounded-3xl px-5 py-3 text-sm outline-none"
                    />
                    <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <header className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="inline-flex items-center bg-white/10 backdrop-blur-md text-white text-sm font-medium px-6 h-9 rounded-3xl">
              ✨ Spring 2026 Collection is here
            </div>
            <h1 className="font-serif text-6xl lg:text-7xl font-bold leading-none tracking-tighter">
              Your style.<br />Your rules.
            </h1>
            <p className="text-xl text-slate-300 max-w-md">
              Premium clothing that feels as good as it looks. Free shipping on orders over $75.
            </p>
            <div className="flex items-center gap-x-4">
              <button
                onClick={() => setCurrentCategory('all')}
                className="bg-white text-slate-900 hover:bg-amber-200 px-8 py-4 rounded-3xl font-semibold flex items-center gap-x-3 text-lg"
              >
                Shop the collection
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => document.getElementById('catalogue-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="border border-white/70 hover:bg-white/10 px-8 py-4 rounded-3xl font-medium flex items-center gap-x-2"
              >
                Browse catalogue
              </button>
            </div>

            <div className="flex items-center gap-x-8 pt-6 text-sm">
              <div className="flex items-center gap-x-2">
                <Truck className="text-emerald-400 w-5 h-5" />
                <span>Free shipping • $75+</span>
              </div>
              <div className="flex items-center gap-x-2">
                <RotateCcw className="text-emerald-400 w-5 h-5" />
                <span>30-day returns</span>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="hidden lg:flex justify-end">
            <div className="relative">
              <img
                src="https://picsum.photos/id/1015/700/800"
                alt="Model wearing Threadly hoodie"
                className="rounded-3xl shadow-2xl w-full max-w-lg object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 px-6 py-4 rounded-3xl shadow-xl flex items-center gap-x-3">
                <div className="text-4xl">👕</div>
                <div>
                  <p className="font-semibold">New Arrivals</p>
                  <p className="text-sm text-slate-500">12 fresh drops today</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CATALOGUE SECTION */}
      <section id="catalogue-section" className="max-w-screen-2xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10">
          <h2 className="text-4xl font-bold tracking-tight">Our Collection</h2>

          {/* Category tabs */}
          <div className="flex gap-x-2 mt-6 lg:mt-0 overflow-x-auto pb-2 lg:pb-0">
            {[
              { label: 'All', value: 'all' },
              { label: 'Men', value: 'men' },
              { label: 'Women', value: 'women' },
              { label: 'Unisex', value: 'unisex' },
              { label: '🔥 Sale', value: 'sale' },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setCurrentCategory(tab.value as any)}
                className={`px-6 py-2.5 rounded-3xl text-sm font-medium whitespace-nowrap ${
                  currentCategory === tab.value
                    ? 'bg-rose-600 text-white shadow-inner'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-400">
              No products found. Try a different search or category.
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.originalPrice && (
                    <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-3xl">
                      SALE
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-medium text-slate-900 line-clamp-2 min-h-[2.5rem]">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-x-2 mt-3">
                    <span className="text-2xl font-semibold">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-slate-400 line-through text-sm">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-6 w-full bg-slate-900 hover:bg-rose-600 text-white h-11 rounded-3xl text-sm font-semibold flex items-center justify-center gap-x-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* CART DRAWER */}
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 z-50 transition-opacity"
            onClick={toggleCart}
          />
          
          {/* Drawer */}
          <div
            className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-[60] flex flex-col transition-transform duration-300 ${
              isCartOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="px-6 py-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-semibold flex items-center gap-x-3">
                <ShoppingBag /> Your Cart
              </h2>
              <button
                onClick={toggleCart}
                className="text-slate-400 hover:text-slate-900"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="text-6xl mb-4">🛍️</div>
                  <p className="font-medium text-slate-400">Your cart is empty</p>
                  <button
                    onClick={() => {
                      toggleCart();
                      setCurrentCategory('all');
                    }}
                    className="mt-8 text-rose-600 font-medium"
                  >
                    Start shopping →
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="flex gap-x-4">
                    <img
                      src={item.product.image}
                      alt=""
                      className="w-20 h-20 object-cover rounded-2xl"
                    />
                    <div className="flex-1">
                      <p className="font-medium leading-tight">{item.product.name}</p>
                      <p className="text-sm text-slate-500 mt-1">
                        ${item.product.price} × {item.quantity}
                      </p>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex border rounded-3xl">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-3 py-1"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 flex items-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-3 py-1"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer summary */}
            {cart.length > 0 && (
              <div className="border-t p-6">
                <div className="flex justify-between text-lg font-medium mb-6">
                  <span>Subtotal</span>
                  <span>${cartTotal}</span>
                </div>
                <button
                  onClick={() => {
                    alert('🎉 Thank you! This is a demo — checkout flow would go here.');
                    setCart([]);
                    toggleCart();
                  }}
                  className="w-full h-14 bg-rose-600 hover:bg-rose-700 text-white rounded-3xl font-semibold text-lg flex items-center justify-center gap-x-3"
                >
                  Proceed to checkout
                  <ArrowRight />
                </button>
                <p className="text-xs text-slate-400 text-center mt-6">
                  Free shipping on orders over $75 • 30-day returns
                </p>
              </div>
            )}
          </div>
        </>
      )}

      {/* Footer hint */}
      <footer className="bg-slate-50 py-12 text-center text-xs text-slate-400 border-t">
        Threadly Demo • Built as a complete Next.js + React web application • Fully interactive catalogue with cart
      </footer>
    </div>
  );
}