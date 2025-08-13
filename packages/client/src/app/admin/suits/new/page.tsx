'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const NewSuitPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    size: 'M',
    color: '',
    price_sale: '',
    price_rent_per_day: '',
    inventory_stock: 1,
    image_url: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5001/api/suits', {
        method: 'POST',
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
        throw new Error('Failed to create suit. Please check your input.');
      }

      alert('Suit created successfully!');
      router.push('/admin/suits');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add New Suit</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        {error && <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">{error}</div>}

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
            {submitting ? 'Creating...' : 'Create Suit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewSuitPage;
