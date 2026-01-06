import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import OrdersManagement from '@/components/OrdersManagement';
import MenuManagement from '@/components/MenuManagement';
import { ClipboardList, UtensilsCrossed, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdminPanel = ({
  orders,
  menuItems,
  categories,
  onUpdateOrderStatus,
  onUpdatePaymentStatus,
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
  onAddCategory,
  onDeleteCategory,
  onLogout,
  t,
  language
}) => {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto"
    >
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-6 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-50 mb-1">{t.admin_panel}</h2>
          <p className="text-gray-600 dark:text-slate-400">{t.orders_management} & {t.menu_management}</p>
        </div>
        
        <Button 
          variant="outline" 
          onClick={onLogout}
          className="border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-700"
        >
          <LogOut className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
          {t.logout}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-6 bg-gray-100 dark:bg-slate-800 p-1">
          <TabsTrigger value="orders" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:text-gray-900 dark:data-[state=active]:text-slate-50">
            <ClipboardList className="w-4 h-4" />
            {t.orders_management}
          </TabsTrigger>
          <TabsTrigger value="menu" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:text-gray-900 dark:data-[state=active]:text-slate-50">
            <UtensilsCrossed className="w-4 h-4" />
            {t.menu_management}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <OrdersManagement
            orders={orders}
            onUpdateOrderStatus={onUpdateOrderStatus}
            onUpdatePaymentStatus={onUpdatePaymentStatus}
            t={t}
            language={language}
          />
        </TabsContent>

        <TabsContent value="menu">
          <MenuManagement
            menuItems={menuItems}
            categories={categories}
            onAddMenuItem={onAddMenuItem}
            onUpdateMenuItem={onUpdateMenuItem}
            onDeleteMenuItem={onDeleteMenuItem}
            onAddCategory={onAddCategory}
            onDeleteCategory={onDeleteCategory}
            t={t}
            language={language}
          />
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default AdminPanel;