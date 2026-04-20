import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin  Panel',
  description: 'Admin panel for management',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
      <footer style={{
          borderTop: '0.5px solid rgba(0,0,0,0.1)',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '13px',
          color: '#64748b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1D9E75', display: 'inline-block' }} />
            <span>AquaSKO</span>
            <span style={{ color: '#94a3b8' }}>— water bodies management system.</span>
          </div>
          <div style={{ display: 'flex', gap: '16px', color: '#94a3b8' }}>
            <span>© 2025</span>
            <span>v1.0.0</span>
          </div>
        </footer>
    </html>
  );
}
