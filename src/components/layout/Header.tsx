'use client'
import React from 'react';
import CartIcon from 'next/image';
import { useCart } from '@/contexts/CartContext';

const Header = () => {
  console.log('Header component starting...');
  const { getTotalItems, cartItems } = useCart();
  const totalItems = getTotalItems();
  console.log('Header render - cartItems:', cartItems, 'totalItems:', totalItems);

  return (
    <>
        <header className="header-bg flex items-center sticky top-0 z-50">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <a href="/" className=" text-2xl" style={{ color: '#585660' }}>
                    GamerShop
                </a>

                <div className="flex items-center gap-2">
                    <a href="/cart" className="relative">
                        <CartIcon 
                            src="/icons/cart-icon.svg" 
                            alt="Cart" 
                            width={24} 
                            height={24}
                            className="text-gray-800"
                        />
                        <span 
                            className="absolute -top-2 -right-2 bg-grey-600 text-white text-xs rounded-full px-2 py-1 font-bold min-w-[20px] text-center z-10"
                            style={{ 
                                backgroundColor: 'grey', 
                                color: 'white', 
                                fontSize: '12px',
                                borderRadius: '50%',
                                padding: '4px 8px',
                                fontWeight: 'bold',
                                minWidth: '20px',
                                textAlign: 'center',
                                position: 'absolute',
                                top: '-8px',
                                right: '-24px',
                                zIndex: 10
                            }}
                        >
                            {totalItems}
                        </span>
                    </a>
                </div>
            </div>
        </header>
    </>
  )
}

export default Header