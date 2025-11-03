// src/App.jsx

import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { NotificationProvider } from './context/NotificationContext'; // 1. Import
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <NotificationProvider> {/* 2. Wrap AppRoutes */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#333',
                  color: '#fff',
                },
              }}
            />
            <AppRoutes />
          </NotificationProvider> {/* 3. Close tag */}
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;