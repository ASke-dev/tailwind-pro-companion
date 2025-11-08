// components/Header.tsx
import Link from 'next/link';

export default function Header() {
  return (
    // Черный фон и толстая зеленая граница
    <header className="fixed top-0 left-0 right-0 z-10 bg-black border-b-4 border-green-400 shadow-lg"> 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
        {/* Логотип: Зеленый акцент */}
        <Link href="/" className="text-2xl font-bold text-black border-4 border-green-400 p-1 bg-green-400">
          TPC
        </Link>
        
        {/* Ссылки: Зеленый текст, черный фон */}
        <nav className="flex space-x-4">
          <NavLink href="/tools" title="Инструменты" />
          <NavLink href="/generator" title="Генератор" />
          <NavLink href="/premium" title="⭐ PRO" />
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, title }: { href: string; title: string }) {
    return (
        // Зеленый текст на черном
        <Link 
            href={href} 
            className="text-green-400 hover:text-green-500 transition duration-150"
        >
            {title}
        </Link>
    );
}