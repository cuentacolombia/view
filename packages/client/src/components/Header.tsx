'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingCartIcon } from '@heroicons/react/24/outline'; // Using heroicons for the icon

const Header = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800">
          Suits & Co.
        </Link>
        <nav>
          <ul className="flex items-center space-x-6">
            <li>
              <Link href="/catalog" className="text-gray-600 hover:text-gray-900">
                Catalog
              </Link>
            </li>
            <li>
              <Link href="/admin/suits" className="text-gray-600 hover:text-gray-900">
                Admin
              </Link>
            </li>
            <li>
              <Link href="/cart" className="relative">
                <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-gray-900" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
