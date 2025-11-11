'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiStar, FiBook, FiShoppingCart, FiSettings } from 'react-icons/fi';

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'My Astro Window', path: '/dashboard', icon: FiStar },
    { name: 'Courses', path: '/courses', icon: FiBook },
    { name: 'Orders', path: '/orders', icon: FiShoppingCart },
    { name: 'Settings', path: '/settings', icon: FiSettings },
  ];

  return (
    <div className="w-64 text-white min-h-screen fixed left-0 top-0 p-6" style={{ backgroundColor: '#b84a58' }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Astro Dashboard</h1>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              pathname === item.path
                ? 'bg-white bg-opacity-20 text-white'
                : 'text-white hover:bg-white hover:bg-opacity-10'
            }`}
          >
            <item.icon className="text-xl" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;

