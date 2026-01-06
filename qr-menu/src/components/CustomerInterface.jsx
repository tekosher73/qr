import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, X, Search, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { siteConfig } from '@/config/siteConfig';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

const CustomerInterface = ({ menuItems, categories, orders, onSubmitOrder, t, language }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [myOrdersOpen, setMyOrdersOpen] = useState(false);
  const { toast } = useToast();

  const tables = Array.from({ length: siteConfig.numberOfTables }, (_, i) => i + 1);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    toast({
      title: t.cart,
      description: `${item.name} ` + t.add
    });
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item =>
      item.id === itemId
        ? { ...item, quantity: Math.max(0, item.quantity + change) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (!selectedTable) {
      toast({
        title: t.table_required,
        description: t.select_table_first,
        variant: "destructive"
      });
      return;
    }
    if (cart.length === 0) {
      toast({
        title: t.cart_empty,
        description: t.cart_empty_msg,
        variant: "destructive"
      });
      return;
    }
    setIsCheckoutOpen(true);
  };

  const submitOrder = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      toast({
        title: t.info_required,
        description: t.provide_details,
        variant: "destructive"
      });
      return;
    }

    const order = {
      tableNumber: selectedTable,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      items: cart,
      total: cartTotal
    };

    onSubmitOrder(order);
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
  };

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const myOrders = orders.filter(order => order.tableNumber === selectedTable);

  if (!selectedTable) {
    return (
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-50 mb-2">{t.welcome}</h2>
          <p className="text-gray-600 dark:text-slate-400">{t.select_table}</p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {tables.map((table) => (
            <motion.button
              key={table}
              onClick={() => setSelectedTable(table)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="aspect-square rounded-xl bg-white dark:bg-slate-800 border-2 border-orange-200 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-center gap-2 p-4"
            >
              <span className="text-sm text-gray-600 dark:text-slate-400 font-medium">{t.table}</span>
              <span className="text-3xl font-bold text-orange-600 dark:text-orange-500">{table}</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Table Info Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-orange-100 dark:border-slate-700 p-4 mb-6 flex items-center justify-between transition-colors">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-sm text-gray-600 dark:text-slate-400">{t.table}:</span>
            <span className="ml-2 text-xl font-bold text-orange-600 dark:text-orange-500">{selectedTable}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedTable(null)}
            className="border-orange-200 dark:border-slate-600 hover:bg-orange-50 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200"
          >
            {t.change_table}
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => setMyOrdersOpen(true)}
            className="relative text-gray-700 dark:text-slate-200 border-gray-200 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700"
          >
            {t.my_orders}
            {myOrders.length > 0 && (
              <span className={`absolute -top-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center ${language === 'ar' ? '-left-2' : '-right-2'}`}>
                {myOrders.length}
              </span>
            )}
          </Button>
          
          <Button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700"
          >
            <ShoppingCart className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
            {t.cart}
            {cartItemCount > 0 && (
              <span className={`bg-white text-orange-600 px-2 py-0.5 rounded-full text-sm font-bold ${language === 'ar' ? 'mr-2' : 'ml-2'}`}>
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-slate-500 w-5 h-5 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
          <input
            type="text"
            placeholder={t.search_placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full py-3 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900/30 outline-none transition-all text-gray-900 dark:text-slate-100 placeholder:text-gray-500 dark:placeholder:text-slate-500 ${language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
            selectedCategory === 'All'
              ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border border-gray-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-slate-500'
          }`}
        >
          {t.all_items}
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border border-gray-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-slate-500'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-orange-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all duration-200"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-slate-50 mb-1">{item.name}</h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-3 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-orange-600 dark:text-orange-500">{siteConfig.currencySymbol}{item.price.toFixed(2)}</span>
                <Button
                  onClick={() => addToCart(item)}
                  className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700"
                >
                  <Plus className={`w-4 h-4 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  {t.add}
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-slate-400 text-lg">{t.no_items_found}</p>
        </div>
      )}

      {/* Cart Dialog */}
      <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-white dark:bg-slate-900 dark:border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-slate-50">{t.your_cart}</DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-slate-400">{t.review_items}</DialogDescription>
          </DialogHeader>

          {cart.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 dark:text-slate-600 mb-3" />
              <p className="text-gray-500 dark:text-slate-400">{t.cart_empty}</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-slate-50">{item.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-slate-400">{siteConfig.currencySymbol}{item.price.toFixed(2)} each</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-slate-600 text-gray-700 dark:text-slate-200"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold w-8 text-center text-gray-900 dark:text-slate-50">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-slate-600 text-gray-700 dark:text-slate-200"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-orange-600 dark:text-orange-500">
                        {siteConfig.currencySymbol}{(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="mt-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t dark:border-slate-800 pt-4 mt-4">
                <div className="flex justify-between items-center text-xl font-bold mb-4">
                  <span className="text-gray-900 dark:text-slate-50">{t.total}:</span>
                  <span className="text-orange-600 dark:text-orange-500">{siteConfig.currencySymbol}{cartTotal.toFixed(2)}</span>
                </div>
                <Button
                  onClick={handleCheckout}
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-lg py-6"
                >
                  {t.proceed_checkout}
                  <ChevronRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Checkout Dialog */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="bg-white dark:bg-slate-900 dark:border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-slate-50">{t.complete_order}</DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-slate-400">{t.provide_contact}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="customerName" className="text-gray-700 dark:text-slate-300">{t.your_name} *</Label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.enter_name}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900/30 outline-none text-gray-900 dark:text-slate-50 placeholder:text-gray-500 dark:placeholder:text-slate-500"
              />
            </div>

            <div>
              <Label htmlFor="customerPhone" className="text-gray-700 dark:text-slate-300">{t.phone_number} *</Label>
              <input
                id="customerPhone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder={t.enter_phone}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-900/30 outline-none text-gray-900 dark:text-slate-50 placeholder:text-gray-500 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-slate-400">{t.table}:</span>
                <span className="font-semibold text-gray-900 dark:text-slate-50">{selectedTable}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-slate-400">{t.items}:</span>
                <span className="font-semibold text-gray-900 dark:text-slate-50">{cartItemCount}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t dark:border-slate-700 pt-2 mt-2">
                <span className="text-gray-900 dark:text-slate-50">{t.total}:</span>
                <span className="text-orange-600 dark:text-orange-500">{siteConfig.currencySymbol}{cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <Button
              onClick={submitOrder}
              className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-lg py-6"
            >
              {t.place_order}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* My Orders Dialog */}
      <Dialog open={myOrdersOpen} onOpenChange={setMyOrdersOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white dark:bg-slate-900 dark:border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-slate-50">{t.my_orders} - {t.table} {selectedTable}</DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-slate-400">{t.track_order}</DialogDescription>
          </DialogHeader>

          {myOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-slate-400">{t.no_orders}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myOrders.map((order) => (
                <div key={order.id} className="border dark:border-slate-700 rounded-lg p-4 bg-white dark:bg-slate-800">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-slate-50">Order #{order.id}</h3>
                      <p className="text-sm text-gray-600 dark:text-slate-400">
                        {new Date(order.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'Completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200'
                            : order.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200'
                        }`}
                      >
                        {order.status}
                      </span>
                      <div className="mt-1">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            order.paymentStatus === 'Paid'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-700 dark:text-slate-300">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-slate-50">
                          {siteConfig.currencySymbol}{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t dark:border-slate-700 pt-2 flex justify-between font-bold">
                    <span className="text-gray-900 dark:text-slate-50">{t.total}:</span>
                    <span className="text-orange-600 dark:text-orange-500">{siteConfig.currencySymbol}{order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CustomerInterface;