import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { siteConfig } from '@/config/siteConfig';

const AdminLogin = ({ onLogin, t }) => {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate a brief network delay for better UX
    setTimeout(() => {
      if (password === siteConfig.adminPassword) {
        onLogin();
        toast({
          title: t.login_success,
          description: t.welcome,
          className: "bg-green-50 border-green-200 dark:bg-green-900/30 dark:border-green-800 dark:text-green-100"
        });
      } else {
        toast({
          title: t.access_denied,
          description: "Incorrect password. Please try again.",
          variant: "destructive"
        });
        setIsLoading(false);
        setPassword('');
      }
    }, 600);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[60vh] p-4"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-orange-100 dark:border-slate-700 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 p-8 text-center">
          <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">{t.admin_panel}</h2>
          <p className="text-orange-100 mt-2 text-sm">Secured Area</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 dark:text-slate-300">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-lg text-gray-900 dark:text-slate-50 placeholder:text-gray-500 dark:placeholder:text-slate-500 dark:bg-slate-900 dark:border-slate-700"
                autoFocus
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transition-all duration-300"
              disabled={isLoading}
            >
              {isLoading ? (
                "Verifying..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Login <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400 dark:text-slate-500">
              Default password is <code className="bg-gray-100 dark:bg-slate-900 px-1 py-0.5 rounded text-gray-600 dark:text-slate-400 font-mono">{siteConfig.adminPassword}</code>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminLogin;