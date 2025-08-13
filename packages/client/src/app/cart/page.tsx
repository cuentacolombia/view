'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart, cartTotal } = useCart();

  const handlePlaceOrder = async () => {
    // In a real app, you would get the logged-in user's ID
    const mockUserId = 1;

    const orderData = {
      userId: mockUserId,
      items: cartItems.map(item => ({ suit_id: item.suit_id, quantity: item.quantity })),
      totalPrice: cartTotal.toFixed(2),
    };

    try {
      const response = await fetch('http://localhost:5001/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error('Failed to place order.');
      }

      alert('Order placed successfully!');
      clearCart();
      // Optionally redirect to an order confirmation page
      // router.push('/order-confirmation');
    } catch (err) {
      alert((err as Error).message);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center">
          <p>Your cart is empty.</p>
          <Link href="/catalog" className="text-blue-500 hover:underline mt-4 inline-block">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {cartItems.map((item) => (
              <div key={item.suit_id} className="flex items-center justify-between border-b py-4">
                <div className="flex items-center">
                  <Image src={item.image_url || '/placeholder.jpg'} alt={item.name} width={80} height={80} className="rounded" />
                  <div className="ml-4">
                    <h2 className="font-bold">{item.name}</h2>
                    <p className="text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="font-semibold">${(parseFloat(item.price_sale) * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.suit_id)} className="ml-4 text-red-500 hover:text-red-700">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-100 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-4">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
