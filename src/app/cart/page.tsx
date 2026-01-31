"use client"; // Zaroori for React state

import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: "Sneakers", price: 50, image: "/sn.jpg", quantity: 1 },
    { id: 2, name: "Smart Watch", price: 100, image: "/sm.jfif", quantity: 2 },
    { id: 3, name: "Backpack", price: 70, image: "/bag.jpg", quantity: 1 },
  ]);

  const increment = (id: number) => {
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrement = (id: number) => {
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item));
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div>
      <Navbar />

      <div className="min-h-screen p-8 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="space-y-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex flex-col md:flex-row items-center bg-white p-4 rounded shadow-md gap-4">
                <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded" />
                
                <div className="flex-1">
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decrement(item.id)}
                      className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-2 text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>

                <p className="text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}

            <div className="text-right text-2xl font-bold mt-4">
              Total: ${totalPrice.toFixed(2)}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
