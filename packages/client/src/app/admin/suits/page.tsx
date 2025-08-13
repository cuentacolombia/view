'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Define the Suit type according to the database schema
interface Suit {
  suit_id: number;
  name: string;
  description: string;
  size: string;
  color: string;
  price_sale: string;
  price_rent_per_day: string;
  inventory_stock: number;
  image_url: string;
}

const ManageSuitsPage = () => {
  const [suits, setSuits] = useState<Suit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuits = async () => {
      try {
        // The backend runs on port 5001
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

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this suit?')) {
      try {
        await fetch(`http://localhost:5001/api/suits/${id}`, {
          method: 'DELETE',
        });
        setSuits(suits.filter((suit) => suit.suit_id !== id));
      } catch (err) {
        alert('Failed to delete suit.');
      }
    }
  };

  if (loading) return <p>Loading suits...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Suits</h1>
        <Link href="/admin/suits/new" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
          + Add New Suit
        </Link>
      </div>
      <div className="bg-white shadow-md rounded">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Size</th>
              <th className="px-4 py-2">Color</th>
              <th className="px-4 py-2">Stock</th>
              <th className="px-4 py-2">Sale Price</th>
              <th className="px-4 py-2">Rental Price/Day</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {suits.map((suit) => (
              <tr key={suit.suit_id} className="border-b">
                <td className="px-4 py-2">{suit.name}</td>
                <td className="px-4 py-2">{suit.size}</td>
                <td className="px-4 py-2">{suit.color}</td>
                <td className="px-4 py-2">{suit.inventory_stock}</td>
                <td className="px-4 py-2">${suit.price_sale}</td>
                <td className="px-4 py-2">${suit.price_rent_per_day}</td>
                <td className="px-4 py-2">
                  <Link href={`/admin/suits/${suit.suit_id}/edit`} className="text-blue-600 hover:underline mr-2">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(suit.suit_id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageSuitsPage;
