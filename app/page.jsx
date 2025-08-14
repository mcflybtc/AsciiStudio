import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-4xl font-bold">Ascii Studio</h1>
      <p className="text-lg text-gray-600">Layout mais fluido com Next.js 14 e Tailwind.</p>
      <Button>Começar</Button>
    </main>
  );
}
