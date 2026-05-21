import { createContext, useContext, useState, type ReactNode } from 'react';

export type Flavor = 'Original' | 'Cherry' | 'Lime' | 'Vanilla';

interface Product {
  id: string;
  name: string;
  flavor: Flavor;
  price: number;
  stock: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface StoreContextType {
  currentFlavor: Flavor;
  setCurrentFlavor: (flavor: Flavor) => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  inventory: Product[];
  updateStock: (productId: string, amount: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const INITIAL_INVENTORY: Product[] = [
  { id: '1', name: 'Aero Original', flavor: 'Original', price: 4.99, stock: 120, image: '' },
  { id: '2', name: 'Aero Cherry', flavor: 'Cherry', price: 5.49, stock: 85, image: '' },
  { id: '3', name: 'Aero Lime', flavor: 'Lime', price: 5.49, stock: 64, image: '' },
  { id: '4', name: 'Aero Vanilla', flavor: 'Vanilla', price: 5.99, stock: 42, image: '' },
];

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [currentFlavor, setCurrentFlavor] = useState<Flavor>('Original');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [inventory, setInventory] = useState<Product[]>(INITIAL_INVENTORY);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateStock = (productId: string, amount: number) => {
    setInventory(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: Math.max(0, p.stock + amount) } : p
    ));
  };

  return (
    <StoreContext.Provider value={{
      currentFlavor,
      setCurrentFlavor,
      cart,
      addToCart,
      removeFromCart,
      inventory,
      updateStock,
      isCartOpen,
      setIsCartOpen
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
