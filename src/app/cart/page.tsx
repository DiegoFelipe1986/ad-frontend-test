'use client'
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const totalPrice = getTotalPrice();

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
			<div className="flex items-center gap-2 mb-8">
				<Link href="/" className="text-gray-600 hover:text-gray-800 transition-colors">
				← Back to Catalog
				</Link>
			</div>
          
			<div className="text-center py-16">
				<h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart</h1>
				<p className="text-gray-600 mb-8">Your cart is empty</p>
				<Link 
					href="/"
					className="bg-gray-700 text-white px-8 py-3 rounded-lg font-medium uppercase hover:bg-gray-800 transition-colors"
				>
					Continue Shopping
				</Link>
			</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
		<div className="container mx-auto px-4 py-8">
			<div className="flex items-center gap-2 mb-8">
				<Link href="/" className="text-gray-600 hover:text-gray-800 transition-colors">
				← Back to Catalog
				</Link>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
			
				<div className="lg:col-span-3">
					<h1 className="text-3xl font-bold text-gray-800 mb-2">Your Cart</h1>
					<p className="text-gray-600 mb-6">{cartItems.length} items</p>
				</div>
				<div className="lg:col-span-2"></div>
				
				<div className="lg:col-span-3">

            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={item.id}>
					<div className="bg-white p-4 flex items-center gap-4 relative">
						<div className="relative w-64 h-40 flex-shrink-0">
							<Image
							src={item.image}
							alt={item.name}
							fill
							className="object-cover rounded"
							/>
						</div>

						<div className="flex-1 min-w-0">
							<div className="text-gray-600 text-sm font-bold uppercase mb-1">
								{item.genre}
							</div>
							<h3 className="font-bold text-gray-800 truncate mb-1">
							{item.name}
							</h3>
							<p className="text-gray-600 text-sm leading-relaxed mb-2">
								{item.description}
							</p>
							<div className="text-right">
								<div className="font-bold text-gray-800">
									${item.price}
								</div>
							</div>
						</div>

						<button
							onClick={() => removeFromCart(item.id)}
							className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors text-lg"
						>
							✕
						</button>
					</div>
                  {index < cartItems.length - 1 && <hr className="border-gray-200 my-4" />}
                </div>
              ))}
            </div>
				</div>

				<div className="lg:col-span-2">
					<div className="bg-white border border-gray-300 rounded-lg p-6 sticky top-4">
						<h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
						<p className="text-gray-600 mb-4">{cartItems.length} items</p>

						<div className="space-y-2 mb-6">
							{cartItems.map((item) => (
								<div key={item.id} className="flex justify-between text-sm">
									<span className="text-gray-600">{item.name}</span>
									<span className="text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
								</div>
							))}
						</div>

						<div className="border-t border-gray-200 pt-4 mb-6">
							<div className="flex justify-between items-center">
								<span className="text-lg font-bold text-gray-800">Order Total</span>
								<span className="text-lg font-bold text-gray-800">${totalPrice.toFixed(2)}</span>
							</div>
						</div>

						<button className="w-full bg-gray-700 text-white py-3 rounded-lg font-medium uppercase hover:bg-gray-800 transition-colors mb-4">
							Checkout
						</button>

						<button
							onClick={clearCart}
							className="w-full text-gray-600 hover:text-red-500 transition-colors text-sm"
						>
							Clear Cart
						</button>
					</div>
				</div>
			</div>
		</div>
    </main>
  );
};

export default CartPage;
