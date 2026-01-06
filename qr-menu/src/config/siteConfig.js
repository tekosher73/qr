/**
 * 🛠️ SITE CONFIGURATION
 * This file allows you to easily customize your restaurant's digital menu.
 */

export const siteConfig = {
  // 🏪 General Restaurant Info
  restaurantName: "Gourmet Bistro",
  restaurantSubtitle: "Digital Menu System",
  currencySymbol: "€", // Change to $, £, etc.

  // 🪑 Table Configuration
  numberOfTables: 20, // How many tables do you have?

  // 🌍 Default Language
  defaultLanguage: 'en', // Options: 'en', 'fr', 'tr', 'de', 'it', 'ar'

  // 🔑 Admin Security
  // Note: For real security in production, this should be handled by a backend service
  adminPassword: "admin123",
};

/**
 * 📝 DEFAULT MENU ITEMS
 * These items will be loaded if no data exists in your browser's local storage.
 * You can edit these to set up your initial menu.
 */
export const defaultMenuItems = [
  {
    id: 1,
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with parmesan and croutons',
    price: 8.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Buffalo Wings',
    description: 'Crispy chicken wings with spicy buffalo sauce',
    price: 11.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with herbs and lemon',
    price: 24.99,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Beef Steak',
    description: 'Premium ribeye steak cooked to perfection',
    price: 32.99,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato, mozzarella, and basil',
    price: 15.99,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 4.99,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop'
  },
  {
    id: 7,
    name: 'Iced Coffee',
    description: 'Cold brew coffee served over ice',
    price: 5.49,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop'
  },
  {
    id: 8,
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    price: 7.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop'
  },
  {
    id: 9,
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 8.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop'
  }
];

/**
 * 🏷️ DEFAULT CATEGORIES
 * Edit this list to change your initial menu sections.
 */
export const defaultCategories = [
  'Appetizers',
  'Main Courses',
  'Beverages',
  'Desserts'
];