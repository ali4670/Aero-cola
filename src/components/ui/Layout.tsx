import { useEffect, useRef, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import Lenis from 'lenis';
import { Experience } from '../3d/Experience';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return <div ref={cursorRef} className="custom-cursor" />;
};

const Navbar = () => {
  const { cart, setIsCartOpen } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference text-white">
      <div className="text-2xl font-black tracking-tighter">AERO-COLA</div>
      <div className="flex gap-8 items-center font-medium">
        <a href="/" className="hover:opacity-50 transition-opacity">Home</a>
        <a href="/products" className="hover:opacity-50 transition-opacity">Flavors</a>
        <a href="/admin" className="hover:opacity-50 transition-opacity">Admin</a>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 hover:scale-110 transition-transform"
        >
          <ShoppingBag size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

const CartSidebar = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart } = useStore();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md glass z-[70] p-8 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Your Tray</h2>
              <button onClick={() => setIsCartOpen(false)}><X size={32} /></button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-50">Tray is empty</div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl">🥤</div>
                    <div className="flex-1">
                      <h3 className="font-bold">{item.name}</h3>
                      <p className="text-sm opacity-60">x{item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-secondary font-bold underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-8 border-t border-black/10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl opacity-60">Total</span>
                <span className="text-3xl font-black">${total.toFixed(2)}</span>
              </div>
              <button className="w-full bg-black text-white py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                Checkout <ArrowRight />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const Layout = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      <CartSidebar />
      
      {/* Persistent 3D Canvas */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
          <Experience />
        </Canvas>
      </div>

      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
};
