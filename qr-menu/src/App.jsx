import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import CustomerInterface from '@/components/CustomerInterface';
import AdminPanel from '@/components/AdminPanel';
import AdminLogin from '@/components/AdminLogin';
import LanguageSelector from '@/components/LanguageSelector';
import ThemeToggle from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import { siteConfig, defaultMenuItems, defaultCategories } from '@/config/siteConfig';
import { translations } from '@/translations';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [language, setLanguage] = useState(siteConfig.defaultLanguage);
  // Initialize theme from local storage or default to light
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });
  
  const { toast } = useToast();

  const t = translations[language];

  // Initialize state from config
  const [menuItems, setMenuItems] = useState(defaultMenuItems);
  const [categories, setCategories] = useState(defaultCategories);
  const [orders, setOrders] = useState([]);

  // Theme effect
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Load data from localStorage on mount
  useEffect(() => {
    const savedMenuItems = localStorage.getItem('restaurantMenuItems');
    const savedCategories = localStorage.getItem('restaurantCategories');
    const savedOrders = localStorage.getItem('restaurantOrders');
    const savedLanguage = localStorage.getItem('restaurantLanguage');

    if (savedMenuItems) setMenuItems(JSON.parse(savedMenuItems));
    if (savedCategories) setCategories(JSON.parse(savedCategories));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedLanguage && translations[savedLanguage]) setLanguage(savedLanguage);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('restaurantMenuItems', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('restaurantCategories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('restaurantOrders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('restaurantLanguage', language);
  }, [language]);

  // Update document direction for Arabic
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      status: 'Received',
      paymentStatus: 'Unpaid'
    };
    setOrders(prev => [newOrder, ...prev]);
    toast({
      title: t.order_received,
      description: t.order_sent.replace('%s', newOrder.id),
      className: "bg-green-50 border-green-200 dark:bg-green-900/30 dark:border-green-800 dark:text-green-100"
    });
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
    toast({
      title: t.order_status + " " + t.update,
      description: `Order #${orderId} is now ${status}`
    });
  };

  const updatePaymentStatus = (orderId, paymentStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, paymentStatus } : order
    ));
    toast({
      title: t.payment_status + " " + t.update,
      description: `Order #${orderId} is now ${paymentStatus}`
    });
  };

  const addMenuItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now()
    };
    setMenuItems(prev => [...prev, newItem]);
    toast({
      title: t.add_item,
      description: `${item.name} has been added`
    });
  };

  const updateMenuItem = (id, updatedItem) => {
    setMenuItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updatedItem } : item
    ));
    toast({
      title: t.edit_item,
      description: `${updatedItem.name} has been updated`
    });
  };

  const deleteMenuItem = (id) => {
    const item = menuItems.find(i => i.id === id);
    setMenuItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: t.delete,
      description: `${item?.name} has been removed`
    });
  };

  const addCategory = (category) => {
    if (!categories.includes(category)) {
      setCategories(prev => [...prev, category]);
      toast({
        title: t.manage_categories,
        description: `${category} has been added`
      });
    }
  };

  const deleteCategory = (category) => {
    setCategories(prev => prev.filter(cat => cat !== category));
    setMenuItems(prev => prev.map(item => 
      item.category === category ? { ...item, category: 'Uncategorized' } : item
    ));
    toast({
      title: t.delete,
      description: `${category} has been removed`
    });
  };

  const handleAdminLogout = () => {
    setIsAuthorized(false);
    toast({
      title: t.logout,
      description: "You have been logged out."
    });
  };

  return (
    <>
      <Helmet>
        <title>{siteConfig.restaurantName} - {siteConfig.restaurantSubtitle}</title>
        <meta name="description" content="Digital menu system with multi-language support" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {/* Header */}
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-orange-100 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img-replace src="https://horizons-cdn.hostinger.com/963eab6d-7362-4ba4-bd4a-767539bd9e95/fd8f81861878dd15e1e7b39fcfeb9a45.png" alt="Safe Meat Steak House Logo" className="h-12 w-auto object-contain" />
            </div>
            
            <div className="flex items-center gap-2 sm:gap-4">
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
              
              <div className="h-6 w-px bg-gray-200 dark:bg-slate-700 mx-1"></div>

              <LanguageSelector currentLang={language} onLanguageChange={setLanguage} />
              
              <button
                onClick={() => setIsAdmin(!isAdmin)}
                className="px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 text-sm whitespace-nowrap shadow-sm"
                style={{
                  background: isAdmin 
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  color: 'white'
                }}
              >
                {isAdmin ? t.customer_view : t.admin_panel}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {isAdmin ? (
            isAuthorized ? (
              <AdminPanel
                orders={orders}
                menuItems={menuItems}
                categories={categories}
                onUpdateOrderStatus={updateOrderStatus}
                onUpdatePaymentStatus={updatePaymentStatus}
                onAddMenuItem={addMenuItem}
                onUpdateMenuItem={updateMenuItem}
                onDeleteMenuItem={deleteMenuItem}
                onAddCategory={addCategory}
                onDeleteCategory={deleteCategory}
                onLogout={handleAdminLogout}
                t={t}
                language={language}
              />
            ) : (
              <AdminLogin 
                onLogin={() => setIsAuthorized(true)} 
                t={t} 
              />
            )
          ) : (
            <CustomerInterface
              menuItems={menuItems}
              categories={categories}
              orders={orders}
              onSubmitOrder={addOrder}
              t={t}
              language={language}
            />
          )}
        </main>

        <Toaster />
      </div>
    </>
  );
}

export default App;