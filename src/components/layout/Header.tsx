import React from 'react';
import CartIcon from 'next/image';

const Header = () => {
  return (
    <>
        <header className="header-bg flex items-center">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <a href="/" className="font-bold text-2xl text-gray-800">
                    GamerShop
                </a>

                <a href="/cart" className="w-6 h-6">
                    <CartIcon 
                        src="/icons/cart-icon.svg" 
                        alt="Cart" 
                        width={256} 
                        height={156}
                        className="text-gray-800"
                    />
                </a>
            </div>
        </header>
    </>
  )
}

export default Header