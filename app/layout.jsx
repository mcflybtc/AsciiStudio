import './globals.css';

export const metadata = {
  title: 'Ascii Studio',
  description: 'Crie e edite arte ASCII com um layout fluido.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
