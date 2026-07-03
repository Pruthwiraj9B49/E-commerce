import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL || "http://127.0.0.1:8000";
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Interactive UI States (Variant state removed)
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(`${BASEURL}/api/products/${id}/`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch product details");
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        // Ignore aborted requests (can happen in dev / strict mode)
        if (err?.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [id, BASEURL]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium animate-pulse">Loading product masterpiece...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex justify-center items-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-red-100">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">⚠️</div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Something went wrong</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <Link to="/" className="inline-block bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-slate-800 transition">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Top Navigation Area */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition shadow-sm w-max"
        >
          <span>←</span> Back to Home
        </Link>
        
        <nav className="text-sm font-medium text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-indigo-600 transition">Shop</Link>
          <span>/</span>
          <span className="text-slate-800 truncate max-w-[200px]">{product?.name}</span>
        </nav>
      </div>

      {product && (
        <main className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-12 p-6 sm:p-8 lg:p-12 transition-all duration-300 hover:shadow-slate-300/40">
          
          {/* Left Side: Premium Showcase Area */}
          <div className="flex flex-col gap-4">
            {/* Added p-8 to ensure padding, mix-blend-multiply for clean white backgrounds */}
            <div className="relative aspect-square w-full rounded-2xl bg-slate-50 overflow-hidden group border border-slate-100 p-8 flex items-center justify-center">
              <span className="absolute top-4 left-4 z-10 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md shadow-indigo-600/20">
                Premium
              </span>
              <img 
                src={product.image || `https://placehold.co/${encodeURIComponent(product.name)}`} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`aspect-square rounded-xl overflow-hidden bg-slate-50 border-2 cursor-pointer transition p-2 flex items-center justify-center ${i === 1 ? 'border-indigo-600 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                  <img src={product.image || `https://placehold.co/${i}`} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Product Details */}
          <div className="flex flex-col justify-between py-2">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                {product.name}
              </h1>
              
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-3xl font-black text-indigo-600">
                  ${product.price}
                </span>
                <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                  In Stock
                </span>
              </div>

              <div className="h-px bg-slate-100 my-6" />

              <p className="text-base text-slate-600 leading-relaxed mb-8">
                {product.description || "No description provided for this premium item. Crafted with top-tier components and designed to excel in real-world application workflows."}
              </p>

              {/* Interactive Quantity Control */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Quantity</h3>
                <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-slate-600 font-bold hover:bg-white rounded-lg transition"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold text-slate-800">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-slate-600 font-bold hover:bg-white rounded-lg transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                className="flex-1 bg-indigo-600 text-white font-semibold py-4 px-8 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                onClick={() => {
                  if (!product) return;
                  // add `quantity` items to cart (preserves existing quantities)
                  addToCart(product, quantity);
                }}
              >
                <span className="group-hover:translate-x-1 transition-transform">Add to Cart</span>
                <span className="text-xl">🛒</span>
              </button>
              <button className="px-6 py-4 rounded-2xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition active:scale-[0.98]">
                ❤️ Wishlist
              </button>
            </div>

          </div>
        </main>
      )}
    </div>
  );
}

export default ProductDetails;