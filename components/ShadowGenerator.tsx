// components/ShadowGenerator.tsx
'use client'; 

import { useState } from 'react';

export default function ShadowGenerator() {
  
  // СОСТОЯНИЕ: Начальные значения для красивой, заметной тени
  const [xOffset, setXOffset] = useState(10); 
  const [yOffset, setYOffset] = useState(15); 
  const [blur, setBlur] = useState(20); 
  const [spread, setSpread] = useState(0); 
  const [color, setColor] = useState('#16a34a'); // Ярко-зеленый (green-600)
  
  // Генерация CSS
  const shadowValue = `${xOffset}px ${yOffset}px ${blur}px ${spread}px ${color}`;
  const cssCode = `box-shadow: ${shadowValue};`;

  const shadowStyle = {
    boxShadow: shadowValue,
  };
  
  // Функция для копирования кода (повышает юзабилити)
  const [isCopied, setIsCopied] = useState(false);
  
  const copyCode = () => {
    navigator.clipboard.writeText(cssCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    // Темный фон, зеленая граница
    <section className="mt-12 p-8 border-4 border-green-400 bg-gray-900"> 
      <h2 className="text-3xl font-bold mb-6 text-green-400"> 
        Инструмент: Визуальный Генератор Теней
      </h2>
      
      {/* 1. Блок Превью */}
      <div className="p-8 bg-gray-800 rounded-lg mb-8 flex items-center justify-center border-4 border-green-400">
        <div 
          style={shadowStyle} 
          // Блок превью светло-серый для контраста с черным фоном
          className="w-48 h-48 bg-gray-800 rounded-lg border-2 border-gray-600 transition-shadow duration-300" 
        />
      </div>

      {/* 2. Блок Контролов */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <RangeControl label={`Смещение X: ${xOffset}px`} min="-50" max="50" value={xOffset} onChange={setXOffset} />
        <RangeControl label={`Смещение Y: ${yOffset}px`} min="-50" max="50" value={yOffset} onChange={setYOffset} />
        <RangeControl label={`Размытие (Blur): ${blur}px`} min="0" max="50" value={blur} onChange={setBlur} />
        <RangeControl label={`Растяжение (Spread): ${spread}px`} min="-20" max="20" value={spread} onChange={setSpread} />
        
        {/* Выбор цвета */}
        <div className="flex flex-col">
            <label className="text-sm font-medium mb-1 text-green-400">Цвет Тени</label> 
            <input 
              type="color" 
              value={color} 
              onChange={(e) => setColor(e.target.value)}
              className="w-full h-10 p-1 border-4 border-green-400 cursor-pointer"
              style={{ backgroundColor: color }} 
            />
        </div>
      </div>
      
      {/* 3. Блок Кода */}
      <div className="mt-10">
        <p className="text-xl font-bold mb-3 text-green-400">Готовый CSS-код:</p>
        <div className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto border-4 border-green-400 font-mono flex justify-between items-center">
          <code className="text-sm">{cssCode}</code>
          
          {/* Кнопка Копирования */}
          <button
            onClick={copyCode}
            className="ml-4 px-3 py-1 text-xs font-bold text-black bg-green-400 border-2 border-green-400 hover:bg-green-500 transition duration-150 transform translate-x-[-2px] translate-y-[-2px] shadow-[2px_2px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none"
          >
            {isCopied ? 'СКОПИРОВАНО!' : 'КОПИРОВАТЬ'}
          </button>
        </div>
      </div>
    </section>
  );
}

// Вспомогательный компонент для ползунков
interface RangeProps {
    label: string;
    min: string;
    max: string;
    value: number;
    onChange: (value: number) => void;
}

const RangeControl: React.FC<RangeProps> = ({ label, min, max, value, onChange }) => (
    <div className="flex flex-col">
        <label className="text-sm font-medium mb-1 text-green-400">{label}</label> 
        <input 
            type="range" 
            min={min} 
            max={max} 
            value={value} 
            onChange={(e) => onChange(Number(e.target.value))}
            // Стилизация ползунка в пиксельном стиле
            className="w-full h-4 bg-gray-900 rounded-lg appearance-none cursor-pointer border-2 border-green-400 [&::-webkit-slider-thumb]:bg-green-400 [&::-webkit-slider-thumb]:border-green-400"
        />
    </div>
);