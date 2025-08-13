'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

// Define the Suit type
interface Suit {
  name: string;
  description: string;
  size: string;
  color: string;
  price_sale: string;
  price_rent_per_day: string;
  inventory_stock: number;
  image_url: string;
}

const EditSuitPage = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [formData, setFormData] = useState<Suit | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchSuit = async () => {
        try {
          const response = await fetch(`http://localhost:5001/api/suits/${id}`);
          if (!response.ok) {
            throw new Error('Suit not found');
          }
          const data = await response.json();
          setFormData({
            ...data,
            price_sale: data.price_sale || '',
            price_rent_per_day: data.price_rent_per_day || ''
          });
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      fetchSuit();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (formData) {
        setFormData({
            ...formData,
            [name]: value,
        });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:5001/api/suits/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            ...formData,
            price_sale: parseFloat(formData.price_sale) || null,
            price_rent_per_day: parseFloat(formData.price_rent_per_day) || null,
            inventory_stock: parseInt(String(formData.inventory_stock), 10)
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update suit. Please check your input.');
      }

      alert('Suit updated successfully!');
      router.push('/admin/suits');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!formData) return <p>Suit not found.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Suit</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        {/* Form fields are the same as the 'new' page, but pre-filled */}
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded"></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
                <label className="block text-gray-700">Size</label>
                <select name="size" value={formData.size} onChange={handleChange} className="w-full p-2 border rounded">
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                </select>
            </div>
            <div>
                <label className="block text-gray-700">Color</label>
                <input type="text" name="color" value={formData.color} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
                <label className="block text-gray-700">Sale Price ($)</label>
                <input type="number" name="price_sale" value={formData.price_sale} onChange={handleChange} className="w-full p-2 border rounded" step="0.01" />
            </div>
            <div>
                <label className="block text-gray-700">Rental Price per Day ($)</label>
                <input type="number" name="price_rent_per_day" value={formData.price_rent_per_day} onChange={handleChange} className="w-full p-2 border rounded" step="0.01" />
            </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Inventory Stock</label>
          <input type="number" name="inventory_stock" value={formData.inventory_stock} onChange={handleChange} className="w-full p-2 border rounded" min="0" required/>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Image URL</label>
          <input type="text" name="image_url" value={formData.image_url} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>

        <div className="flex justify-end">
          <Link href="/admin/suits" className="bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400 mr-2">
            Cancel
          </Link>
          <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600" disabled={submitting}>
            {submitting ? 'Updating...' : 'Update Suit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSuitPage;
