import React from 'react';
import { ShoppingBag, Heart, User } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartItemsCount: number;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, cartItemsCount }) => {
  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-rose-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="font-playfair text-3xl font-bold text-rose-900 cursor-pointer hover:text-rose-700 transition-colors"
            onClick={() => onNavigate('home')}
          >
            Livos Boutique
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`font-medium transition-colors ${
                currentPage === 'home' 
                  ? 'text-rose-600 border-b-2 border-rose-600 pb-1' 
                  : 'text-gray-600 hover:text-rose-600'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => onNavigate('catalog')}
              className={`font-medium transition-colors ${
                currentPage === 'catalog' 
                  ? 'text-rose-600 border-b-2 border-rose-rose-600 pb-1' 
                  : 'text-gray-600 hover:text-rose-600'
              }`}
            >
              Vestidos
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-rose-600 transition-colors">
              <Heart className="w-6 h-6" />
            </button>
            <button className="p-2 text-gray-600 hover:text-rose-600 transition-colors">
              <User className="w-6 h-6" />
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-gray-600 hover:text-rose-600 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;