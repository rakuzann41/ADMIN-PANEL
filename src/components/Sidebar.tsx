'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { authStorage } from '@/lib/auth';
import { Droplets, Users, LayoutDashboard, LogOut } from 'lucide-react';

const links = [
  { href: '/',            label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/users',       label: 'Users',        icon: Users },
  { href: '/water-bodies',label: 'Water bodies', icon: Droplets },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="sidebar">
      <h2>AquaSKO Admin Panel</h2>
      <p>Interactive Dashboard for Water Bodies Data, Users, and Measurement Management.</p>
      <nav className="nav">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? 'active' : ''}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Icon size={16} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ marginTop: 24 }}>
        <button
          className="btn secondary"
          onClick={() => {
            authStorage.clear();
            router.push('/login');
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
}