import './globals.css';

export const metadata = {
  title: '?ngel descendiendo del Monte Sina?',
  description: 'Ilustraci?n generativa en SVG de un ?ngel descendiendo del Monte Sina?',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
