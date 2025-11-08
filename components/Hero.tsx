// components/Hero.tsx
export default function Hero() {
  return (
    // Черный фон, зеленая граница
    <section className="text-center pt-32 pb-16 bg-black border-b-8 border-green-400"> 
      <div className="max-w-5xl mx-auto px-4">
        {/* Заголовок: Яркий зеленый текст, темно-красная пиксельная тень для контраста */}
        <h1 className="text-5xl font-extrabold text-green-400 mb-4 [text-shadow:_4px_4px_0_rgb(150_0_0_/_1)]">
          TPC: ПИКСЕЛЬНЫЙ ИНСТРУМЕНТАРИЙ
        </h1>
        {/* Описание: Темно-серый текст на черном */}
        <p className="text-xl text-gray-400 mb-8">
          Генерируй компоненты, палитры и тени с помощью ИИ. Ускорь разработку в стиле 8-бит.
        </p>
        
        {/* Кнопка: Яркий зеленый акцент (Зеленый для действия) */}
        <button className="px-8 py-3 text-lg font-bold text-black bg-green-400 border-4 border-green-400 hover:bg-green-500 transform translate-x-[-4px] translate-y-[-4px] shadow-[4px_4px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none transition duration-150">
          Начать Генерацию!
        </button>
      </div>
    </section>
  );
}