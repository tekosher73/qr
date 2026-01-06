import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, AlertCircle, DollarSign, Phone, User } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const OrdersManagement = ({ orders, onUpdateOrderStatus, onUpdatePaymentStatus, t, language }) => {
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPayment, setFilterPayment] = useState('All');

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'All' || order.status === filterStatus;
    const matchesPayment = filterPayment === 'All' || order.paymentStatus === filterPayment;
    return matchesStatus && matchesPayment;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'In Progress':
        return <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800';
    }
  };

  const getPaymentColor = (status) => {
    return status === 'Paid'
      ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800'
      : 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600';
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
              {t.order_status}
            </label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="text-gray-900 dark:text-slate-50 dark:bg-slate-900 dark:border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="dark:bg-slate-900 dark:border-slate-700">
                <SelectItem value="All">{t.all_items}</SelectItem>
                <SelectItem value="Received">{t.received}</SelectItem>
                <SelectItem value="In Progress">{t.in_progress}</SelectItem>
                <SelectItem value="Completed">{t.completed}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
              {t.payment_status}
            </label>
            <Select value={filterPayment} onValueChange={setFilterPayment}>
              <SelectTrigger className="text-gray-900 dark:text-slate-50 dark:bg-slate-900 dark:border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="dark:bg-slate-900 dark:border-slate-700">
                <SelectItem value="All">{t.all_items}</SelectItem>
                <SelectItem value="Paid">{t.paid}</SelectItem>
                <SelectItem value="Unpaid">{t.unpaid}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-4">
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">Total Orders</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-slate-50">{orders.length}</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg shadow-sm border border-yellow-200 dark:border-yellow-800 p-4">
          <p className="text-sm text-yellow-700 dark:text-yellow-400 mb-1">{t.received}</p>
          <p className="text-3xl font-bold text-yellow-800 dark:text-yellow-500">
            {orders.filter(o => o.status === 'Received').length}
          </p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg shadow-sm border border-blue-200 dark:border-blue-800 p-4">
          <p className="text-sm text-blue-700 dark:text-blue-400 mb-1">{t.in_progress}</p>
          <p className="text-3xl font-bold text-blue-800 dark:text-blue-500">
            {orders.filter(o => o.status === 'In Progress').length}
          </p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg shadow-sm border border-green-200 dark:border-green-800 p-4">
          <p className="text-sm text-green-700 dark:text-green-400 mb-1">{t.completed}</p>
          <p className="text-3xl font-bold text-green-800 dark:text-green-500">
            {orders.filter(o => o.status === 'Completed').length}
          </p>
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-12 text-center">
          <AlertCircle className="w-16 h-16 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-slate-400 text-lg">{t.no_items_found}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <motion.div
              key={order.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-slate-50">Order #{order.id}</h3>
                    <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 rounded-full text-sm font-semibold">
                      {t.table} {order.tableNumber}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{order.customerName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      <span>{order.customerPhone}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(order.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-semibold ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </span>
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-semibold ${getPaymentColor(order.paymentStatus)}`}>
                    <DollarSign className="w-4 h-4" />
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-gray-50 dark:bg-slate-900/50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-900 dark:text-slate-50 mb-3">Order Items:</h4>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="text-gray-700 dark:text-slate-300">
                        <span className="font-semibold">{item.quantity}x</span> {item.name}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-slate-50">
                        {siteConfig.currencySymbol}{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-300 dark:border-slate-700 mt-3 pt-3 flex justify-between items-center">
                  <span className="font-bold text-lg text-gray-900 dark:text-slate-50">{t.total}:</span>
                  <span className="font-bold text-2xl text-orange-600 dark:text-orange-500">
                    {siteConfig.currencySymbol}{order.total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    {t.order_status}
                  </label>
                  <Select
                    value={order.status}
                    onValueChange={(value) => onUpdateOrderStatus(order.id, value)}
                  >
                    <SelectTrigger className="text-gray-900 dark:text-slate-50 dark:bg-slate-900 dark:border-slate-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-slate-900 dark:border-slate-700">
                      <SelectItem value="Received">{t.received}</SelectItem>
                      <SelectItem value="In Progress">{t.in_progress}</SelectItem>
                      <SelectItem value="Completed">{t.completed}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    {t.payment_status}
                  </label>
                  <Select
                    value={order.paymentStatus}
                    onValueChange={(value) => onUpdatePaymentStatus(order.id, value)}
                  >
                    <SelectTrigger className="text-gray-900 dark:text-slate-50 dark:bg-slate-900 dark:border-slate-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-slate-900 dark:border-slate-700">
                      <SelectItem value="Unpaid">{t.unpaid}</SelectItem>
                      <SelectItem value="Paid">{t.paid}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersManagement;