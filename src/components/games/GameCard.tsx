
import React, { useState } from 'react'
import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';

interface GameCardProps {
    id: string;
    name: string;
    genre: string;
    price: number;
    image: string;
    description: string;
    isNew: boolean;
}

const GameCard = ({ id, name, genre, price, image, description, isNew }: GameCardProps) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    console.log('Adding to cart:', { id, name, genre, price, image, description, isNew });
    addToCart({ id, name, genre, price, image, description, isNew });
  };

  return (
    <>
        <div className="bg-white rounded-2xl border border-gray-300 w-full max-w-[380px] h-[436px] overflow-hidden mx-auto">
            <div className="relative p-6">
                <Image
                src={image}
                alt={name}
                width={332}
                height={240}
                className="w-full h-[240px] object-cover rounded-t-2xl border-t border-gray-300"
                />

                {isNew && (
                    <div className="absolute top-[30px] left-[30px] bg-gray-200 text-gray-700 rounded text-xs font-medium flex items-center justify-center" style={{ width: '57px', height: '32px', borderRadius: '4px' }}>
                        New
                    </div>
                )}
            </div>
        
            <div className="flex flex-col gap-3 p-6 pt-0">
                <div className="text-[#737373] text-base font-bold uppercase" style={{ fontFamily: 'Archivo, sans-serif', lineHeight: '16px' }}>
                    {genre}
                </div>
                <div className="flex justify-between items-center">
                <div className="relative flex-1 pr-2 min-w-0">
                    <h3 
                        className="text-black font-medium truncate cursor-help block overflow-hidden" 
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                    >
                    {name}
                    </h3>
                    {showTooltip && (
                    <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-10 whitespace-nowrap">
                        {name}
                        <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                    )}
                </div>
                <span className="text-black font-bold whitespace-nowrap">${price}</span>
                </div>

                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-white border border-black text-black py-3 px-4 rounded uppercase text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                    add to Cart
                </button>
            </div>
        </div>
    </>
  )
}

export default GameCard