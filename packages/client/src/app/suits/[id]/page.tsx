'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file

// Define the Suit type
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

const SuitDetailPage = () => {
  const params = useParams();
  const id = params.id as string;

  const [suit, setSuit] = useState<Suit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);
  const [availability, setAvailability] = useState<{ isAvailable: boolean; msg?: string } | null>(null);

  useEffect(() => {
    if (id) {
      const fetchSuitDetails = async () => {
        try {
          const response = await fetch(`http://localhost:5001/api/suits/${id}`);
          if (!response.ok) throw new Error('Suit not found');
          const data = await response.json();
          setSuit(data);
        } catch (err) {
          setError((err as Error).message);
        } finally {
          setLoading(false);
        }
      };
      fetchSuitDetails();
    }
  }, [id]);

  const handleCheckAvailability = async () => {
      if (!suit) return;
      const { startDate, endDate } = dateRange[0];
      // Format dates to YYYY-MM-DD
      const start = startDate.toISOString().split('T')[0];
      const end = endDate.toISOString().split('T')[0];

      const response = await fetch(`http://localhost:5001/api/rentals/availability/${suit.suit_id}?start_date=${start}&end_date=${end}`);
      const data = await response.json();
      setAvailability(data);
  };

  const handleBooking = async () => {
      if (!suit || !availability?.isAvailable) {
          alert("Please select available dates first.");
          return;
      }
      const { startDate, endDate } = dateRange[0];
      const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24)) || 1;
      const totalPrice = days * parseFloat(suit.price_rent_per_day);

      const bookingData = {
          userId: 1, // Mock user ID
          suitId: suit.suit_id,
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0],
          totalPrice: totalPrice.toFixed(2),
      };

      try {
          const response = await fetch('http://localhost:5001/api/rentals', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(bookingData)
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.msg || "Failed to book rental.");
          alert("Booking successful!");
      } catch (err) {
          alert((err as Error).message);
      }
  };

  if (loading) return <p className="p-10 text-center">Loading suit details...</p>;
  if (error) return <p className="p-10 text-center text-red-500">Error: {error}</p>;
  if (!suit) return <p className="p-10 text-center">Suit not found.</p>;

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Image src={suit.image_url || '/placeholder.jpg'} alt={suit.name} width={500} height={600} className="rounded-lg object-cover w-full" />
        </div>
        <div>
          <h1 className="text-4xl font-bold">{suit.name}</h1>
          <p className="text-gray-600 mt-2">{suit.description}</p>
          <div className="mt-4">
            <p><strong>Color:</strong> {suit.color}</p>
            <p><strong>Size:</strong> {suit.size}</p>
          </div>
          <div className="mt-4">
            {suit.price_sale && <p className="text-2xl font-bold text-blue-600">Buy for ${suit.price_sale}</p>}
            {suit.price_rent_per_day && <p className="text-2xl font-bold text-green-600">Rent for ${suit.price_rent_per_day}/day</p>}
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-semibold mb-2">Rent this Suit</h2>
            <DateRange
              editableDateInputs={true}
              onChange={item => setDateRange([item.selection])}
              moveRangeOnFirstSelection={false}
              ranges={dateRange}
              minDate={new Date()}
            />
            <button onClick={handleCheckAvailability} className="mt-4 w-full bg-gray-800 text-white py-2 rounded">Check Availability</button>
            {availability && (
                <div className={`mt-4 p-2 rounded text-center ${availability.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {availability.isAvailable ? 'This suit is available for the selected dates!' : availability.msg}
                </div>
            )}
            <button onClick={handleBooking} disabled={!availability?.isAvailable} className="mt-4 w-full bg-green-600 text-white py-3 rounded disabled:bg-gray-400">
                Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuitDetailPage;
