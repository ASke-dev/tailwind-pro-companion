// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    // Черный фон
    <footer className="w-full bg-black border-t-4 border-green-400 mt-20 p-8"> 
      <div className="max-w-7xl mx-auto text-center text-gray-400 text-sm">
        
        {/* Партнерка: Зеленый акцент на ссылке */}
        <p className="mb-4">
          ⚡ Хостинг для разработчиков: Быстро, как пиксель! 
          <a 
            href="[ВАША ПАРТНЕРСКАЯ ССЫЛКА]" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-500 font-bold ml-1"
          >
            Деплой на Vercel
          </a>
        </p>

        {/* Копирайт */}
        <p className="border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} Tailwind Pro Companion. | 
          <Link href="/privacy" className="hover:underline ml-1 text-green-400">Политика</Link>
        </p>
      </div>
    </footer>
  );
}