import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Plus, 
  Search, 
  Bell, 
  Settings,
  Menu,
  X,
  Edit2,
  Trash2,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  History,
  Moon,
  Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { format } from 'date-fns';
import { cn } from './lib/utils';
import { MOCK_FABRICS, MOCK_CUSTOMERS, MOCK_ORDERS } from './mockData';
import { FabricItem, Order, Customer, FabricType } from './types';

// --- Components ---

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
        <Icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
      </div>
      {trend && (
        <div className={cn(
          "flex items-center text-xs font-medium px-2 py-1 rounded-full",
          trend === 'up' ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
        )}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {change}%
        </div>
      )}
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
  </div>
);

const SettingsView = ({ darkMode, onToggleDarkMode }: { darkMode: boolean, onToggleDarkMode: () => void }) => (
  <div className="max-w-4xl mx-auto space-y-6">
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Appearance</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Customize how KMC Tex Fab looks on your device.</p>
      </div>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-xl">
              {darkMode ? <Moon className="w-6 h-6 text-indigo-400" /> : <Sun className="w-6 h-6 text-amber-500" />}
            </div>
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Switch between light and dark themes.</p>
            </div>
          </div>
          <button 
            onClick={onToggleDarkMode}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
              darkMode ? "bg-indigo-600" : "bg-slate-200"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                darkMode ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
        </div>
      </div>
    </div>

    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-50 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">System Information</h3>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">Version</span>
          <span className="font-medium text-slate-900 dark:text-white">1.2.0-stable</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">Last Sync</span>
          <span className="font-medium text-slate-900 dark:text-white">{format(new Date(), 'dd/MM/yyyy HH:mm')}</span>
        </div>
      </div>
    </div>
  </div>
);

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message }: any) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
        >
          <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 text-sm">{message}</p>
          </div>
          <div className="p-4 bg-slate-50 flex items-center justify-end gap-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="px-4 py-2 bg-rose-600 text-white rounded-xl text-sm font-bold hover:bg-rose-700 shadow-lg shadow-rose-200 transition-colors"
            >
              Delete
            </button>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const Dashboard = ({ fabrics, orders, stats }: { fabrics: FabricItem[], orders: Order[], stats: any }) => {
  const stockByType = useMemo(() => {
    const types: Record<string, number> = {};
    fabrics.forEach(f => {
      types[f.type] = (types[f.type] || 0) + f.stockLength;
    });
    return Object.entries(types).map(([name, value]) => ({ name, value }));
  }, [fabrics]);

  const salesData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const data = days.map(day => ({ name: day, sales: 0 }));
    
    orders.forEach(order => {
      const dayName = days[new Date(order.orderDate).getDay()];
      const dayData = data.find(d => d.name === dayName);
      if (dayData) dayData.sales += order.totalAmount;
    });
    
    return data;
  }, [orders]);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Inventory Value (Cost)" value={`₹${stats.inventoryValue.toLocaleString('en-IN')}`} change="12.5" trend="up" icon={Layers} />
        <StatCard title="Stock in Meters" value={`${stats.totalStock.toLocaleString('en-IN')}m`} change="3.2" trend="up" icon={Package} />
        <StatCard title="Total Profit" value={`₹${stats.totalProfit.toLocaleString('en-IN')}`} change="15.4" trend="up" icon={TrendingUp} />
        <StatCard title="Monthly Revenue" value={`₹${stats.totalRevenue.toLocaleString('en-IN')}`} change="2.4" trend="up" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Weekly Sales Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={document.documentElement.classList.contains('dark') ? "#334155" : "#f1f5f9"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-full mb-3">
                  <History className="w-6 h-6 text-slate-400" />
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">No recent activity found.</p>
              </div>
            ) : (
              orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/30">
                    <ShoppingCart className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Order from {order.customerName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {format(new Date(order.orderDate), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
          {orders.length > 0 && (
            <button className="w-full mt-6 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors border-t border-slate-50 dark:border-slate-700 pt-4">
              View All Activity
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Stock Distribution by Type</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockByType}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stockByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {stockByType.map((item, i) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Inventory = ({ fabrics, onSave, onDelete }: { fabrics: FabricItem[], onSave: (f: FabricItem) => void, onDelete: (id: string) => void }) => {
  const [search, setSearch] = useState('');
  const [editingFabric, setEditingFabric] = useState<FabricItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewCost, setPreviewCost] = useState<number>(0);
  const [previewMargin, setPreviewMargin] = useState<number>(0);
  
  const filteredFabrics = fabrics.filter(f => 
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.type.toLowerCase().includes(search.toLowerCase()) ||
    f.hsnCode?.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (fabric: FabricItem) => {
    setEditingFabric(fabric);
    setPreviewCost(fabric.costPrice || 0);
    setPreviewMargin(fabric.marginPercent || 0);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingFabric(null);
    setPreviewCost(0);
    setPreviewMargin(0);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const costPrice = Number(formData.get('costPrice'));
    const marginPercent = Number(formData.get('marginPercent'));
    const pricePerMeter = costPrice * (1 + marginPercent / 100);

    const newFabric: FabricItem = {
      id: editingFabric?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      type: formData.get('type') as FabricType,
      color: formData.get('color') as string,
      pattern: formData.get('pattern') as string,
      gsm: Number(formData.get('gsm')),
      width: Number(formData.get('width')),
      stockLength: Number(formData.get('stockLength')),
      costPrice,
      marginPercent,
      pricePerMeter,
      hsnCode: formData.get('hsnCode') as string,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    onSave(newFabric);
    setIsModalOpen(false);
  };

  const previewPrice = previewCost * (1 + previewMargin / 100);

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-bottom border-slate-50 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Fabric Inventory</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search fabrics..." 
                className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-full md:w-64 dark:text-slate-200"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button 
              onClick={handleAddNew}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Fabric
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 dark:bg-slate-700/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Fabric Name</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Cost/m</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Margin</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Price/m</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              {filteredFabrics.map((fabric) => (
                <tr key={fabric.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center mr-3">
                        <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">{fabric.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{fabric.pattern} • {fabric.color} • HSN: {fabric.hsnCode}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{fabric.type}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-200 font-medium">{fabric.stockLength}m</td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">₹{fabric.costPrice?.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-sm text-emerald-600 dark:text-emerald-400 font-medium">{fabric.marginPercent}%</td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-white font-bold">₹{fabric.pricePerMeter.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleEdit(fabric)} 
                        className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDelete(fabric.id)} 
                        className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <form onSubmit={handleSubmit}>
                <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{editingFabric ? 'Edit Fabric' : 'Add New Fabric Roll'}</h3>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Fabric Name</label>
                      <input name="name" defaultValue={editingFabric?.name} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" placeholder="e.g. Premium Silk" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Type</label>
                      <select name="type" defaultValue={editingFabric?.type} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200">
                        <option>Cotton</option>
                        <option>Silk</option>
                        <option>Linen</option>
                        <option>Polyester</option>
                        <option>Wool</option>
                        <option>Denim</option>
                        <option>Velvet</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Color</label>
                      <input name="color" defaultValue={editingFabric?.color} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Pattern</label>
                      <input name="pattern" defaultValue={editingFabric?.pattern} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">GSM</label>
                      <input name="gsm" defaultValue={editingFabric?.gsm} required type="number" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Width (in)</label>
                      <input name="width" defaultValue={editingFabric?.width} required type="number" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">HSN Code</label>
                      <input name="hsnCode" defaultValue={editingFabric?.hsnCode} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Stock Length (m)</label>
                      <input name="stockLength" defaultValue={editingFabric?.stockLength} required type="number" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Cost Price (₹)</label>
                      <input 
                        name="costPrice" 
                        value={previewCost}
                        onChange={(e) => setPreviewCost(Number(e.target.value))}
                        required 
                        type="number" 
                        step="0.01" 
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Margin (%)</label>
                      <input 
                        name="marginPercent" 
                        value={previewMargin}
                        onChange={(e) => setPreviewMargin(Number(e.target.value))}
                        required 
                        type="number" 
                        step="0.1" 
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" 
                      />
                    </div>
                  </div>
                  <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl flex justify-between items-center">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase">Calculated Selling Price:</span>
                    <span className="text-lg font-bold text-indigo-700 dark:text-indigo-300">₹{previewPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} /m</span>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 dark:bg-slate-700/50 flex items-center justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">Save Fabric</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};


const Orders = ({ orders, fabrics, customers, onSave, onDelete }: { orders: Order[], fabrics: FabricItem[], customers: Customer[], onSave: (o: Order) => void, onDelete: (id: string) => void }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFabricId, setSelectedFabricId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [discountPercent, setDiscountPercent] = useState(0);

  const selectedFabric = fabrics.find(f => f.id === selectedFabricId);
  const subtotal = selectedFabric ? selectedFabric.pricePerMeter * quantity : 0;
  const discountAmount = subtotal * (discountPercent / 100);
  const totalAmount = subtotal - discountAmount;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const customerId = formData.get('customerId') as string;
    const customer = customers.find(c => c.id === customerId);
    const fabric = fabrics.find(f => f.id === selectedFabricId);

    if (!customer || !fabric) return;

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      customerId,
      customerName: customer.companyName,
      fabricId: selectedFabricId,
      fabricName: fabric.name,
      quantity,
      unitPrice: fabric.pricePerMeter,
      discountPercent,
      totalAmount,
      status: 'Pending',
      orderDate: new Date().toISOString(),
    };

    onSave(newOrder);
    setIsModalOpen(false);
    setSelectedFabricId('');
    setQuantity(1);
    setDiscountPercent(0);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-bottom border-slate-50 dark:border-slate-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Orders</h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
          >
            <Plus className="w-4 h-4 mr-1" /> New Order
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 dark:bg-slate-700/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Fabric</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Discount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              {orders.map((order) => {
                const customer = customers.find(c => c.id === order.customerId);
                return (
                  <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">#{order.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{customer?.companyName}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{customer?.contactPerson}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{order.fabricName} ({order.quantity}m)</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{format(new Date(order.orderDate), 'dd/MM/yyyy')}</td>
                    <td className="px-6 py-4 text-sm text-rose-600 dark:text-rose-400 font-medium">{order.discountPercent}%</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">₹{order.totalAmount.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        order.status === 'Delivered' ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : 
                        order.status === 'Shipped' ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => onDelete(order.id)} 
                        className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              <form onSubmit={handleSubmit}>
                <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Create New Sales Order</h3>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Select Customer</label>
                    <select name="customerId" required className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200">
                      <option value="">Choose a customer...</option>
                      {customers.map(c => (
                        <option key={c.id} value={c.id}>{c.companyName}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Select Fabric</label>
                    <select 
                      value={selectedFabricId} 
                      onChange={(e) => setSelectedFabricId(e.target.value)}
                      required 
                      className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200"
                    >
                      <option value="">Choose a fabric...</option>
                      {fabrics.map(f => (
                        <option key={f.id} value={f.id}>{f.name} (Stock: {f.stockLength}m)</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Quantity (meters)</label>
                      <input 
                        type="number" 
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        min="1"
                        max={selectedFabric?.stockLength}
                        required 
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Discount (%)</label>
                      <input 
                        type="number" 
                        value={discountPercent}
                        onChange={(e) => setDiscountPercent(Number(e.target.value))}
                        min="0"
                        max="100"
                        required 
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" 
                      />
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl space-y-2">
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                      <span>Subtotal:</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-xs text-rose-500 dark:text-rose-400 uppercase font-semibold">
                      <span>Discount ({discountPercent}%):</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-600 pt-2">
                      <span>Total:</span>
                      <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 dark:bg-slate-700/50 flex items-center justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">Create Order</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Customers = ({ customers, onSave, onDelete }: { customers: Customer[], onSave: (c: Customer) => void, onDelete: (id: string) => void }) => {
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingCustomer(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCustomer: Customer = {
      id: editingCustomer?.id || Math.random().toString(36).substr(2, 9),
      companyName: formData.get('companyName') as string,
      contactPerson: formData.get('contactPerson') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      totalOrders: editingCustomer?.totalOrders || 0,
    };
    onSave(newCustomer);
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="p-6 border-bottom border-slate-50 dark:border-slate-700 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">B2B Customers</h3>
        <button onClick={handleAddNew} className="flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700">
          <Plus className="w-4 h-4 mr-1" /> Add Customer
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 dark:bg-slate-700/50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Company</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Orders</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{customer.companyName}</td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{customer.contactPerson}</td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{customer.email}</td>
                <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-200 font-bold">{customer.totalOrders}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEdit(customer)} 
                      className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete(customer.id)} 
                      className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <form onSubmit={handleSubmit}>
                <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h3>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Company Name</label>
                    <input name="companyName" defaultValue={editingCustomer?.companyName} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Contact Person</label>
                    <input name="contactPerson" defaultValue={editingCustomer?.contactPerson} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Email</label>
                      <input name="email" defaultValue={editingCustomer?.email} required type="email" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Phone</label>
                      <input name="phone" defaultValue={editingCustomer?.phone} required type="text" className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-slate-200" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 dark:bg-slate-700/50 flex items-center justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">Save Customer</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);
  
  // Modal State
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });
  
  // App State
  const [fabrics, setFabrics] = useState<FabricItem[]>(MOCK_FABRICS);
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS.map(o => ({
    ...o,
    customerName: MOCK_CUSTOMERS.find(c => c.id === o.customerId)?.companyName || 'Unknown',
    fabricName: MOCK_FABRICS.find(f => f.id === o.fabricId)?.name || 'Unknown',
    quantity: o.quantity || 0,
    fabricId: o.fabricId || ''
  })));

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
    const totalStock = fabrics.reduce((acc, f) => acc + f.stockLength, 0);
    const inventoryValue = fabrics.reduce((acc, f) => acc + (f.stockLength * (f.costPrice || 0)), 0);
    const activeOrders = orders.filter(o => o.status !== 'Delivered').length;
    
    const totalCostOfGoodsSold = orders.reduce((acc, o) => {
      const fabric = fabrics.find(f => f.id === o.fabricId);
      return acc + (o.quantity * (fabric?.costPrice || 0));
    }, 0);
    
    const totalProfit = totalRevenue - totalCostOfGoodsSold;

    return {
      totalRevenue,
      totalStock,
      activeOrders,
      inventoryValue,
      totalProfit
    };
  }, [fabrics, orders]);

  const handleSaveFabric = (fabric: FabricItem) => {
    setFabrics(prev => {
      const exists = prev.find(f => f.id === fabric.id);
      if (exists) {
        return prev.map(f => f.id === fabric.id ? fabric : f);
      }
      return [fabric, ...prev];
    });
  };

  const handleDeleteFabric = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Fabric',
      message: 'Are you sure you want to delete this fabric? This action cannot be undone.',
      onConfirm: () => setFabrics(prev => prev.filter(f => f.id !== id)),
    });
  };

  const handleSaveCustomer = (customer: Customer) => {
    setCustomers(prev => {
      const exists = prev.find(c => c.id === customer.id);
      if (exists) {
        return prev.map(c => c.id === customer.id ? customer : c);
      }
      return [customer, ...prev];
    });
  };

  const handleDeleteCustomer = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Customer',
      message: 'Are you sure you want to delete this customer? This will not delete their order history.',
      onConfirm: () => setCustomers(prev => prev.filter(c => c.id !== id)),
    });
  };

  const handleSaveOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    // Update stock
    setFabrics(prev => prev.map(f => {
      if (f.id === order.fabricId) {
        return { ...f, stockLength: Math.max(0, f.stockLength - order.quantity) };
      }
      return f;
    }));
    // Update customer order count
    setCustomers(prev => prev.map(c => {
      if (c.id === order.customerId) {
        return { ...c, totalOrders: (c.totalOrders || 0) + 1 };
      }
      return c;
    }));
  };

  const handleDeleteOrder = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Order',
      message: 'Are you sure you want to delete this order?',
      onConfirm: () => setOrders(prev => prev.filter(o => o.id !== id)),
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <ConfirmationModal 
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        onConfirm={confirmModal.onConfirm}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Sidebar Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[45] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-transform duration-300 lg:relative lg:translate-x-0",
        !isSidebarOpen && "-translate-x-full lg:hidden"
      )}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">
                <Package className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">KMC Tex Fab</h1>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1 mt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  activeTab === item.id 
                    ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" 
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  activeTab === item.id ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                )} />
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="activeTab"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" 
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-50 dark:border-slate-700">
            <button 
              onClick={() => {
                setActiveTab('settings');
                if (window.innerWidth < 1024) setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors",
                activeTab === 'settings' 
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" 
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 mr-4 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white capitalize">
              {activeTab === 'settings' ? 'Settings' : navItems.find(i => i.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search everything..." 
                className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-64 dark:text-slate-200"
              />
            </div>
            <button className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && <Dashboard fabrics={fabrics} orders={orders} stats={stats} />}
              {activeTab === 'inventory' && <Inventory fabrics={fabrics} onSave={handleSaveFabric} onDelete={handleDeleteFabric} />}
              {activeTab === 'orders' && <Orders orders={orders} fabrics={fabrics} customers={customers} onSave={handleSaveOrder} onDelete={handleDeleteOrder} />}
              {activeTab === 'customers' && <Customers customers={customers} onSave={handleSaveCustomer} onDelete={handleDeleteCustomer} />}
              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Revenue Forecast</h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={orders.map((o, i) => ({ name: format(new Date(o.orderDate), 'dd/MM'), amount: o.totalAmount }))}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#334155" : "#f1f5f9"} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: darkMode ? '#94a3b8' : '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: darkMode ? '#94a3b8' : '#64748b' }} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#ffffff', borderColor: darkMode ? '#334155' : '#f1f5f9', color: darkMode ? '#f1f5f9' : '#0f172a' }}
                              itemStyle={{ color: darkMode ? '#f1f5f9' : '#0f172a' }}
                              formatter={(value) => [`₹${value}`, 'Amount']} 
                            />
                            <Line type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} dot={{ r: 6, fill: '#6366f1' }} activeDot={{ r: 8 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Profit vs Revenue</h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={orders.map((o) => {
                            const fabric = fabrics.find(f => f.id === o.fabricId);
                            const cost = o.quantity * (fabric?.costPrice || 0);
                            const profit = o.totalAmount - cost;
                            return {
                              name: format(new Date(o.orderDate), 'dd/MM'),
                              revenue: o.totalAmount,
                              profit: profit
                            };
                          })}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#334155" : "#f1f5f9"} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: darkMode ? '#94a3b8' : '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: darkMode ? '#94a3b8' : '#64748b' }} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#ffffff', borderColor: darkMode ? '#334155' : '#f1f5f9', color: darkMode ? '#f1f5f9' : '#0f172a' }}
                              itemStyle={{ color: darkMode ? '#f1f5f9' : '#0f172a' }}
                            />
                            <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} name="Revenue" />
                            <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="Profit" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'settings' && <SettingsView darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
