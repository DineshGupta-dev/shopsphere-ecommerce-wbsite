import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Loader2, Edit3, Trash2, Tag, Layers, Search, Image as ImageIcon, DollarSign } from 'lucide-react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/productService';
import { Product } from '../types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function ManageProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    stock: 0
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingId(product.id);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        image: product.image,
        stock: product.stock || 0
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        description: '',
        price: 0,
        category: '',
        image: '',
        stock: 0
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingId) {
        await updateProduct(editingId, formData);
        toast.success('Product updated successfully', { icon: '✨' });
      } else {
        await addProduct(formData);
        toast.success('Product added successfully', { icon: '🎉' });
      }
      handleCloseModal();
      fetchProducts();
    } catch (err) {
      console.error("Error saving product", err);
      toast.error("Failed to save product");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      try {
        await deleteProduct(id);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (err) {
        console.error("Error deleting product", err);
        toast.error("Failed to delete product");
      }
    }
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full bg-white relative">
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white"></div>

      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Link to="/admin" className="inline-flex items-center text-sm font-semibold text-gray-400 hover:text-gray-900 mb-8 transition-colors uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Dashboard
        </Link>
      </motion.div>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-extrabold text-gray-900 font-display">Inventory</h1>
          <p className="mt-2 text-gray-500 text-lg">Manage products, pricing, and stock.</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full sm:w-64 pl-11 pr-4 py-3 bg-gray-50 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-gray-900 focus:bg-white transition-all shadow-sm"
            />
          </div>
          <button 
            onClick={() => handleOpenModal()} 
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-full shadow-md text-sm font-bold text-white bg-gray-900 hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Product
          </button>
        </motion.div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/50">
              <tr>
                <th scope="col" className="px-8 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Product</th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Category</th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Price</th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Stock</th>
                <th scope="col" className="relative px-8 py-5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-8 py-6 whitespace-nowrap flex items-center">
                      <div className="h-14 w-14 bg-gray-100 rounded-2xl mr-4"></div>
                      <div className="h-4 w-40 bg-gray-100 rounded"></div>
                    </td>
                    <td className="px-6 py-6 whitespace-nowrap"><div className="h-6 w-24 bg-gray-100 rounded-full"></div></td>
                    <td className="px-6 py-6 whitespace-nowrap"><div className="h-5 w-16 bg-gray-100 rounded"></div></td>
                    <td className="px-6 py-6 whitespace-nowrap"><div className="h-5 w-10 bg-gray-100 rounded"></div></td>
                    <td className="px-8 py-6 whitespace-nowrap"><div className="h-8 w-20 bg-gray-100 rounded-lg ml-auto"></div></td>
                  </tr>
                ))
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-24 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-4">
                      <Search className="w-6 h-6 text-gray-300" />
                    </div>
                    <p className="text-xl font-bold text-gray-900 mb-2 font-display">No products found</p>
                    <p className="text-gray-500 max-w-sm mx-auto">
                      {searchQuery ? `No products match your search "${searchQuery}".` : "Start by adding your first product to the store."}
                    </p>
                  </td>
                </tr>
              ) : (
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.tr 
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="group hover:bg-gray-50/50 transition-colors duration-200"
                    >
                      <td className="px-8 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-14 w-14 rounded-2xl overflow-hidden border border-gray-100 bg-white">
                            <img className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out" src={product.image} alt={product.name} />
                          </div>
                          <div className="ml-5">
                            <div className="text-base font-bold text-gray-900 truncate max-w-[250px] font-display">{product.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1.5 inline-flex items-center text-xs font-bold rounded-lg bg-gray-100 text-gray-700 uppercase tracking-widest gap-1 border border-gray-200/50">
                          <Tag className="w-3 h-3" />
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-base font-bold text-gray-900 font-mono">
                          ${product.price ? product.price.toFixed(2) : "0.00"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold font-mono border ${product.stock <= 5 ? 'bg-red-50 text-red-700 border-red-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                          {product.stock}
                        </div>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleOpenModal(product)} 
                            className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                            title="Edit Product"
                          >
                            <Edit3 className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(product.id, product.name)} 
                            className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modern Glassmorphism Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:p-0">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" 
                onClick={handleCloseModal}
              />
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative z-10 inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl w-full border border-gray-100/50"
              >
                <form onSubmit={handleSave}>
                  <div className="bg-white px-8 pt-8 pb-6">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-md">
                        {editingId ? <Edit3 className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                      </div>
                      <div>
                        <h3 className="text-2xl font-extrabold text-gray-900 font-display">
                          {editingId ? 'Edit Product' : 'New Product'}
                        </h3>
                        <p className="text-sm text-gray-500 font-medium">Fill in the product details below.</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                        <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="block w-full rounded-xl border-none bg-gray-50 shadow-inner focus:ring-2 focus:ring-gray-900 sm:text-sm p-4 transition-all" placeholder="Enter product name" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                        <textarea required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="block w-full rounded-xl border-none bg-gray-50 shadow-inner focus:ring-2 focus:ring-gray-900 sm:text-sm p-4 transition-all resize-none" rows={3} placeholder="Write a brief product description..."></textarea>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Price</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <DollarSign className="h-4 w-4 text-gray-400" />
                            </div>
                            <input type="number" step="0.01" min="0" required value={formData.price} onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })} className="block w-full rounded-xl border-none bg-gray-50 shadow-inner focus:ring-2 focus:ring-gray-900 sm:text-base font-mono pl-10 p-4 transition-all" placeholder="0.00" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Stock</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <Layers className="h-4 w-4 text-gray-400" />
                            </div>
                            <input type="number" min="0" required value={formData.stock} onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })} className="block w-full rounded-xl border-none bg-gray-50 shadow-inner focus:ring-2 focus:ring-gray-900 sm:text-base font-mono pl-10 p-4 transition-all" placeholder="0" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Category</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Tag className="h-4 w-4 text-gray-400" />
                          </div>
                          <input type="text" required value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="block w-full rounded-xl border-none bg-gray-50 shadow-inner focus:ring-2 focus:ring-gray-900 sm:text-sm pl-10 p-4 transition-all uppercase tracking-wide" placeholder="e.g. APPAREL" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image URL</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <ImageIcon className="h-4 w-4 text-gray-400" />
                          </div>
                          <input type="url" required value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="block w-full rounded-xl border-none bg-gray-50 shadow-inner focus:ring-2 focus:ring-gray-900 sm:text-sm pl-10 p-4 transition-all" placeholder="https://..." />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-8 py-6 flex justify-end gap-3 border-t border-gray-100">
                    <button type="button" onClick={handleCloseModal} disabled={isSaving} className="px-6 py-3 rounded-full text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 focus:outline-none transition-all hover:scale-105 active:scale-95 disabled:opacity-50">
                      Cancel
                    </button>
                    <button type="submit" disabled={isSaving} className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-gray-900 text-sm font-bold text-white hover:bg-gray-800 focus:outline-none transition-all hover:scale-105 active:scale-95 shadow-md disabled:opacity-70 disabled:hover:scale-100">
                      {isSaving ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : null}
                      {editingId ? 'Save Changes' : 'Publish Product'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
