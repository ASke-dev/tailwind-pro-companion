// app/layout.tsx

// 1. Импортируем пиксельный шрифт
import { Press_Start_2P } from 'next/font/google'; 
import './globals.css';
import type { Metadata } from 'next';

// 2. Создаем переменную для шрифта
const pixelFont = Press_Start_2P({ 
  subsets: ['latin'],
  weight: '400', // Press Start 2P имеет только один вес 400
});

// 3. SEO-метаданные остаются (это отлично!)
export const metadata: Metadata = {
  title: 'Tailwind Pro Companion | Генераторы и Инструменты для Веб-Разработчиков',
  description: 'Самые быстрые визуальные генераторы (тени, градиенты, анимация) и туториалы для разработчиков, использующих Tailwind CSS и React. Ускорь свою разработку в 10 раз!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 4. Применяем шрифт ко всему телу документа
    <html lang="ru">
      <body className={pixelFont.className}>{children}</body> 
    </html>
  );
}