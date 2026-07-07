import Providers from './providers';
import './globals.css';

export const metadata = {
  title: 'Office IT Helpdesk & Asset Management',
  description: 'Internal IT Helpdesk & Asset Management System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
