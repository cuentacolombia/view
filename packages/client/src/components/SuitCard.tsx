import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

// Define the Suit type again for type safety in the component
interface Suit {
  suit_id: number;
  name: string;
  size: string;
  color: string;
  price_sale: string;
  price_rent_per_day: string;
  image_url: string;
}

interface SuitCardProps {
  suit: Suit;
  onAddToCart: (suit: Suit) => void;
}

const SuitCard: React.FC<SuitCardProps> = ({ suit, onAddToCart }) => {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden">
      <Link href={`/suits/${suit.suit_id}`}>
        <div className="relative w-full h-64">
            <Image
                src={suit.image_url || '/placeholder.jpg'} // Provide a fallback image
                alt={suit.name}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300 hover:scale-105"
            />
        </div>
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-bold">{suit.name}</h3>
        <p className="text-gray-600">{suit.color} - Size: {suit.size}</p>
        <div className="mt-4 flex justify-between items-center">
          <div>
            {suit.price_sale && <p className="text-xl font-semibold">${suit.price_sale}</p>}
            {suit.price_rent_per_day && <p className="text-sm text-gray-500">${suit.price_rent_per_day}/day rental</p>}
          </div>
          <button
            onClick={() => onAddToCart(suit)}
            className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuitCard;
