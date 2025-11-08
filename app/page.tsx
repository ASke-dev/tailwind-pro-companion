// app/page.tsx

import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ShadowGenerator from '../components/ShadowGenerator'; 

export default function Home() {
  return (
    // Устанавливаем черный фон для всей страницы
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="pt-16"> 
        <Hero />
        
        {/* Раздел с рекламой AdSense (самый дорогой баннер) */}
        <div className="max-w-7xl mx-auto px-4 my-12 text-center">
            <div className="h-60 bg-gray-900 border-4 border-green-400 flex items-center justify-center text-xl text-green-400">
                [МЕСТО ДЛЯ AdSense 970x250 - Самый дорогой баннер]
            </div>
        </div>

        {/* Секция с первым инструментом */}
        <div className="max-w-7xl mx-auto px-4">
             <ShadowGenerator /> 
        </div>

      </main>
      
      <Footer />
    </div>
  );
}