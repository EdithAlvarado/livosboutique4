import React from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { products } from '../data/products';

interface CatalogProps {
  onAddToCart: (product: Product) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onAddToCart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-5xl font-bold text-rose-900 mb-4">
            Catálogo de Vestidos
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explora nuestra colección cuidadosamente seleccionada de vestidos únicos
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card-product group">
              {/* Product Image Placeholder */}
              <div className="placeholder-image h-64 relative overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Heart className="w-8 h-8 mb-2 text-rose-400" />
                  <p className="text-sm font-medium text-center">
                    Aquí va la imagen del vestido
                  </p>
                  <p className="text-xs text-rose-400 mt-1">{product.category}</p>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-rose-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-rose-600 p-2 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-playfair text-lg font-semibold text-rose-900 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-rose-600">
                      ${product.price}
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="inline-block bg-rose-100 text-rose-600 text-xs px-3 py-1 rounded-full font-medium capitalize">
                      {product.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-medium py-3 px-4 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Agregar al carrito</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalog;