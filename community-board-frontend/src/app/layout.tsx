import './globals.css';
import { AuthProvider } from './contexts/AuthContext';
import { Toaster } from '@/components/ui/toaster';

export const metadata = {
  title: 'Community Board',
  description: 'A platform for community engagement',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
        {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
