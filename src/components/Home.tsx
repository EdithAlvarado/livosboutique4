import React from 'react';
import { Star, Gift, Percent } from 'lucide-react';
import { promotions } from '../data/products';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-rose-900 mb-6">
              Elegancia <span className="text-amber-500">Atemporal</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Descubre nuestra colección de vestidos únicos que realzan tu belleza natural
            </p>
            
            {/* Banner Promotion Placeholder */}
            <div className="placeholder-image h-80 md:h-96 mb-8 mx-auto max-w-4xl">
              <div className="text-center">
                <Gift className="w-16 h-16 mx-auto mb-4 text-rose-400" />
                <p className="text-lg font-medium">Aquí va la imagen</p>
                <p className="text-sm text-rose-400">Promoción principal</p>
              </div>
            </div>
            
            <button
              onClick={() => onNavigate('catalog')}
              className="btn-primary text-lg px-8 py-4"
            >
              Ver vestidos
            </button>
          </div>
        </div>
      </section>

      {/* Promotions Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-rose-900 mb-4">
              Ofertas Especiales
            </h2>
            <p className="text-gray-600 text-lg">No te pierdas estas increíbles promociones</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {promotions.map((promo) => (
              <div key={promo.id} className="card-product p-6">
                <div className="placeholder-image h-48 mb-4">
                  <div className="text-center">
                    <Star className="w-8 h-8 mx-auto mb-2 text-rose-400" />
                    <p className="text-sm">Imagen del producto</p>
                  </div>
                </div>
                
                <h3 className="font-playfair text-xl font-semibold text-rose-900 mb-2">
                  {promo.title}
                </h3>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-rose-600">
                      ${promo.price}
                    </span>
                    {promo.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${promo.originalPrice}
                      </span>
                    )}
                  </div>
                  <div className="bg-rose-100 text-rose-600 px-2 py-1 rounded-full text-xs font-medium">
                    Oferta
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coupons Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-rose-900 mb-4">
              Cupones Exclusivos
            </h2>
            <p className="text-gray-600">Ahorra aún más con nuestros cupones especiales</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-rose-100 to-pink-100 p-8 rounded-2xl border-2 border-dashed border-rose-300">
              <div className="flex items-center space-x-4">
                <div className="bg-rose-500 p-3 rounded-full">
                  <Percent className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-rose-900">20% OFF</h3>
                  <p className="text-rose-600">En tu primera compra</p>
                  <p className="text-sm text-rose-500 mt-1">Código: BIENVENIDA20</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-amber-50 to-yellow-100 p-8 rounded-2xl border-2 border-dashed border-amber-300">
              <div className="flex items-center space-x-4">
                <div className="bg-amber-500 p-3 rounded-full">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-amber-900">Envío Gratis</h3>
                  <p className="text-amber-600">En compras mayores a $100</p>
                  <p className="text-sm text-amber-500 mt-1">Código: ENVIOGRATIS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;