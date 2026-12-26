import './globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'SmartWasteX',
  description: 'AI-Based Smart Waste Management System',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
