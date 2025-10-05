import React from 'react';
import CartIcon from 'next/image';

const Header = () => {
  return (
    <>
        <header className="header-bg flex items-center">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className="font-bold text-2xl text-gray-800">
                    GamerShop
                </div>

                <div className="w-6 h-6">
                    <CartIcon 
                        src="/icons/cart-icon.svg" 
                        alt="Cart" 
                        width={24} 
                        height={24}
                        className="text-gray-800"
                    />
                </div>
            </div>
        </header>
    </>
  )
}

export default Header