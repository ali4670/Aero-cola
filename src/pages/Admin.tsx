import { useStore } from '../context/StoreContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { TrendingUp, Package, DollarSign, Users } from 'lucide-react';

const MOCK_SALES_DATA = [
  { name: 'Mon', sales: 4000, revenue: 2400 },
  { name: 'Tue', sales: 3000, revenue: 1398 },
  { name: 'Wed', sales: 2000, revenue: 9800 },
  { name: 'Thu', sales: 2780, revenue: 3908 },
  { name: 'Fri', sales: 1890, revenue: 4800 },
  { name: 'Sat', sales: 2390, revenue: 3800 },
  { name: 'Sun', sales: 3490, revenue: 4300 },
];

const Admin = () => {
  const { inventory, updateStock } = useStore();

  return (
    <div className="pt-32 px-10 min-h-screen pb-20 bg-[#f5f5f7]">
      <div className="mb-12">
        <h1 className="text-5xl font-black mb-2">CONTROL CENTER</h1>
        <p className="opacity-60 font-medium">Neural telemetry and inventory management.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Revenue', value: '$124,592', icon: <DollarSign />, color: 'text-primary' },
          { label: 'Active Users', value: '12,402', icon: <Users />, color: 'text-accent' },
          { label: 'Units Shipped', value: '45,210', icon: <Package />, color: 'text-secondary' },
          { label: 'Growth', value: '+24.5%', icon: <TrendingUp />, color: 'text-primary' },
        ].map((stat, i) => (
          <div key={i} className="glass p-8 rounded-[32px] shadow-sm">
            <div className={`mb-4 ${stat.color}`}>{stat.icon}</div>
            <div className="text-sm font-bold opacity-40 uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-black">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-10">
          <div className="glass p-10 rounded-[40px]">
            <h3 className="text-2xl font-black mb-8">Sales Velocity</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_SALES_DATA}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#007AFF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#007AFF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#007AFF" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass p-10 rounded-[40px]">
            <h3 className="text-2xl font-black mb-8">Revenue Projection</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_SALES_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="revenue" fill="#000" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Inventory Management */}
        <div className="glass p-10 rounded-[40px]">
          <h3 className="text-2xl font-black mb-8">Inventory Sync</h3>
          <div className="space-y-6">
            {inventory.map(product => (
              <div key={product.id} className="pb-6 border-b border-black/5 last:border-0">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="font-black">{product.name}</div>
                    <div className="text-xs opacity-40 uppercase font-bold tracking-widest">{product.flavor}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-black ${product.stock < 50 ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
                    {product.stock} Units
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => updateStock(product.id, -10)}
                    className="flex-1 bg-black/5 py-2 rounded-xl font-bold hover:bg-black/10 transition-colors"
                  >
                    -10
                  </button>
                  <button 
                    onClick={() => updateStock(product.id, 10)}
                    className="flex-1 bg-black/5 py-2 rounded-xl font-bold hover:bg-black/10 transition-colors"
                  >
                    +10
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
