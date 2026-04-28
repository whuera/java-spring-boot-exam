import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prueba Técnica — Java & Spring Boot Senior',
  description: 'Evaluación técnica para desarrolladores Java/Spring Boot nivel senior',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gh-bg text-gh-text min-h-screen font-mono antialiased">
        {children}
      </body>
    </html>
  );
}
