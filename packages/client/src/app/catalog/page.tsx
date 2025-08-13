'use client';

import { useState, useEffect } from 'react';
import SuitCard from '@/components/SuitCard';
import { useCart } from '@/context/CartContext';

// Define the Suit type
interface Suit {
  suit_id: number;
  name: string;
  size: string;
  color: string;
  price_sale: string;
  price_rent_per_day: string;
  image_url: string;
}

const CatalogPage = () => {
  const [suits, setSuits] = useState<Suit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchSuits = async () => {
      try {
        const response = await fetch('http://localhost:5001/api/suits');
        if (!response.ok) {
          throw new Error('Failed to fetch suits');
        }
        const data = await response.json();
        setSuits(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSuits();
  }, []);

  const handleAddToCart = (suit: Suit) => {
    addToCart(suit);
    alert(`${suit.name} has been added to your cart!`);
  };

  if (loading) return <div className="text-center p-10">Loading catalog...</div>;
  if (error) return <div className="text-center p-10 text-red-500">Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Our Collection</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {suits.map((suit) => (
          <SuitCard key={suit.suit_id} suit={suit} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default CatalogPage;
