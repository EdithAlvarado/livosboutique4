import React from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onNavigate: (page: string) => void;
}

const Cart: React.FC<CartProps> = ({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onNavigate 
}) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="mb-8">
              <ShoppingBag className="w-24 h-24 text-rose-300 mx-auto mb-4" />
              <h1 className="font-playfair text-4xl font-bold text-rose-900 mb-4">
                Tu carrito está vacío
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                ¡Agrega algunos vestidos hermosos a tu colección!
              </p>
              <button
                onClick={() => onNavigate('catalog')}
                className="btn-primary inline-flex items-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Continuar comprando</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-playfair text-4xl font-bold text-rose-900">
            Mi Carrito
          </h1>
          <button
            onClick={() => onNavigate('catalog')}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Seguir comprando</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-rose-100 overflow-hidden">
          <div className="p-6 border-b border-rose-100">
            <p className="text-gray-600">
              {totalItems} {totalItems === 1 ? 'producto' : 'productos'} en tu carrito
            </p>
          </div>

          <div className="divide-y divide-rose-100">
            {cartItems.map((item) => (
              <div key={item.id} className="p-6 hover:bg-rose-25 transition-colors">
                <div className="flex items-center space-x-4">
                  {/* Product Image Placeholder */}
                  <div className="placeholder-image w-20 h-20 flex-shrink-0">
                    <div className="text-center">
                      <ShoppingBag className="w-6 h-6 mx-auto text-rose-400" />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-playfair text-lg font-semibold text-rose-900 truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 capitalize">
                      Categoría: {item.category}
                    </p>
                    <p className="text-xl font-bold text-rose-600 mt-1">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="p-1 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    
                    <span className="w-8 text-center font-medium text-rose-900">
                      {item.quantity}
                    </span>
                    
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right min-w-0">
                    <p className="font-bold text-rose-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="p-6 bg-gradient-to-r from-rose-50 to-pink-50 border-t border-rose-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-lg text-gray-600">Total:</p>
                <p className="font-playfair text-3xl font-bold text-rose-900">
                  ${total.toFixed(2)}
                </p>
              </div>
            </div>
            
            <button className="w-full btn-primary text-lg py-4">
              Finalizar compra
            </button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              Envío gratuito en compras superiores a $100
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;