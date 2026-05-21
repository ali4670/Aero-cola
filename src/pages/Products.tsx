import { useStore, type Flavor } from '../context/StoreContext';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Products = () => {
  const { inventory, addToCart, currentFlavor, setCurrentFlavor } = useStore();

  const flavorColors: Record<Flavor, string> = {
    Original: 'bg-primary',
    Cherry: 'bg-secondary',
    Lime: 'bg-accent',
    Vanilla: 'bg-white border',
  };

  return (
    <div className="pt-32 px-10 min-h-screen pb-20">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h1 className="text-6xl font-black mb-4">THE LAB</h1>
          <p className="text-xl opacity-60">Select your extraction profile.</p>
        </div>
        <div className="flex gap-4">
          {(Object.keys(flavorColors) as Flavor[]).map(flavor => (
            <button
              key={flavor}
              onClick={() => setCurrentFlavor(flavor)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                currentFlavor === flavor 
                ? 'bg-black text-white scale-110 shadow-xl' 
                : 'glass hover:bg-black/5'
              }`}
            >
              {flavor}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {inventory.map((product) => (
          <motion.div
            key={product.id}
            layoutId={product.id}
            className={`glass p-8 rounded-[40px] flex flex-col items-center text-center transition-all ${
              currentFlavor === product.flavor ? 'ring-4 ring-black/5 scale-[1.02]' : 'opacity-80'
            }`}
          >
            <div className={`w-32 h-32 rounded-full mb-8 flex items-center justify-center text-4xl ${flavorColors[product.flavor]}`}>
              🥤
            </div>
            <h3 className="text-2xl font-black mb-2">{product.name}</h3>
            <p className="text-3xl font-black mb-8">${product.price}</p>
            
            <button
              onClick={() => addToCart(product)}
              className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Plus size={20} /> Add to Cart
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Products;
