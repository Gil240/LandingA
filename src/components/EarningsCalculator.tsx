import svgPaths from "../imports/svg-sy4ndw7j4x";
import { useState, useRef, useEffect } from "react";

const productLevels = [10, 20, 30, 40, 50];

// Earnings calculation based on products (MXN per week)
const calculateEarnings = (products: number) => {
  // Base calculation: ~137 MXN per product per week
  return products * 137.2;
};

// Find closest product level
const findClosestLevel = (percentage: number) => {
  const index = Math.round((percentage / 100) * (productLevels.length - 1));
  return productLevels[Math.max(0, Math.min(index, productLevels.length - 1))];
};

export function EarningsCalculator() {
  const [selectedProducts, setSelectedProducts] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const earnings = calculateEarnings(selectedProducts);
  
  // Calculate slider position (0-100%)
  const sliderPosition = ((selectedProducts - 10) / 40) * 100;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const closestLevel = findClosestLevel(percentage);
    setSelectedProducts(closestLevel);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleSliderClick = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const closestLevel = findClosestLevel(percentage);
    setSelectedProducts(closestLevel);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <>
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[84px] left-[720px] text-[52px] text-black text-center top-[897px] translate-x-[-50%] w-[966px]">
        Únete como Socio IKNAL y genera ingresos a tu ritmo
      </p>
      
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[84px] left-[233px] text-[32px] text-black text-center text-nowrap top-[1121px] translate-x-[-50%] whitespace-pre">
        Ganancias estimadas
      </p>
      
      <p className="absolute bg-clip-text bg-gradient-to-b font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold from-[#0f3d3c] leading-[84px] left-[67px] text-[52px] text-nowrap to-[#0a2928] top-[1184px] whitespace-pre transition-all duration-500" style={{ WebkitTextFillColor: "transparent" }}>
        {Math.round(earnings).toLocaleString('es-MX')} MNX
      </p>
      
      <p className="absolute bg-clip-text bg-gradient-to-b font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold from-[#0f3d3c] leading-[84px] left-[341px] text-[48px] text-nowrap to-[#0a2928] top-[1185px] whitespace-pre" style={{ WebkitTextFillColor: "transparent" }}>
        por semana
      </p>
      
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[46px] left-[125.5px] text-[20px] text-[rgba(0,0,0,0.8)] text-center text-nowrap top-[1258px] translate-x-[-50%] whitespace-pre">
        Aproximado
      </p>
      
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[46px] left-[797.5px] text-[20px] text-[rgba(0,0,0,0.8)] text-center text-nowrap top-[1132px] translate-x-[-50%] whitespace-pre">
        Productos por semana
      </p>
      
      {/* Slider Track - Clickable */}
      <div 
        ref={sliderRef}
        className="absolute h-[20px] left-[709.99px] top-[1234.48px] w-[663.019px] cursor-pointer"
        onClick={handleSliderClick}
      >
        <div className="absolute bottom-[8.5px] left-0 right-0 top-[8.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 664 3">
            <line stroke="url(#paint0_linear_calc)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="661.519" y1="1.5" y2="1.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_calc" x1="331.509" x2="331.509" y1="3" y2="4">
                <stop stopColor="#1BC8C0" />
                <stop offset="0.5" stopColor="#6B4CFF" />
                <stop offset="1" stopColor="#1BC8C0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      {/* Interactive Slider Dots */}
      <div className="absolute left-[709.99px] top-[1243px] w-[663.019px] h-[6px] pointer-events-none">
        {productLevels.map((level, index) => {
          const dotPosition = (index / (productLevels.length - 1)) * 100;
          const isActive = level === selectedProducts;
          
          return (
            <div
              key={level}
              className="absolute cursor-pointer group pointer-events-auto"
              style={{
                left: `${dotPosition}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProducts(level);
              }}
            >
              <div 
                className={`rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'w-[12px] h-[12px] bg-gradient-to-b from-[#1BC8C0] via-[#6B4CFF] to-[#1BC8C0]' 
                    : 'w-[8px] h-[8px] bg-gray-400 group-hover:w-[10px] group-hover:h-[10px] group-hover:bg-[#6B4CFF]'
                }`}
              />
            </div>
          );
        })}
      </div>
      
      {/* Vertical Line Indicator (animated) */}
      <div 
        className="absolute flex h-[66px] items-center justify-center top-[1178px] w-px transition-all duration-500 ease-out pointer-events-none"
        style={{ 
          left: `${709.99 + (663.019 * sliderPosition / 100)}px`,
          "--transform-inner-width": "66", 
          "--transform-inner-height": "0" 
        } as React.CSSProperties}
      >
        <div className="flex-none rotate-[269.132deg]">
          <div className="h-0 relative w-[66.008px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-3px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66 3">
                <line stroke="url(#paint0_linear_calc2)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="64.5076" y1="1.5" y2="1.5" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_calc2" x1="33.0038" x2="33.0038" y1="3" y2="4">
                    <stop stopColor="#1BC8C0" />
                    <stop offset="0.5" stopColor="#6B4CFF" />
                    <stop offset="1" stopColor="#1BC8C0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Draggable Circle Indicator */}
      <div 
        className={`absolute size-[42px] top-[1223px] transition-all ease-out cursor-grab active:cursor-grabbing ${
          isDragging ? 'duration-0 scale-110' : 'duration-500 scale-100 hover:scale-110'
        }`}
        style={{ 
          left: `${709.99 + (663.019 * sliderPosition / 100) - 21}px`
        }}
        onMouseDown={handleMouseDown}
      >
        <svg className="block size-full pointer-events-none" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
          <circle cx="21" cy="21" fill="url(#paint0_linear_circle)" r="21" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_circle" x1="21" x2="21" y1="0" y2="42">
              <stop stopColor="#1BC8C0" />
              <stop offset="0.5" stopColor="#6B4CFF" />
              <stop offset="1" stopColor="#1BC8C0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Products Pill (animated) */}
      <div 
        className="absolute h-[50px] top-[1140px] w-[159px] transition-all duration-500 ease-out pointer-events-none"
        style={{ 
          left: `${709.99 + (663.019 * sliderPosition / 100) - 79.5}px`
        }}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 159 50">
          <path d={svgPaths.p3216e100} fill="url(#paint0_linear_rect)" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_rect" x1="79.5" x2="79.5" y1="0" y2="50">
              <stop stopColor="#0F3D3C" />
              <stop offset="1" stopColor="#0A2928" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      <p 
        className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[46px] text-[20px] text-center text-nowrap text-white top-[1142px] translate-x-[-50%] whitespace-pre transition-all duration-500 ease-out pointer-events-none"
        style={{ 
          left: `${709.99 + (663.019 * sliderPosition / 100)}px`
        }}
      >
        {selectedProducts} productos
      </p>
      
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[21px] left-[710px] text-[12px] text-[rgba(0,0,0,0.6)] top-[1284px] w-[663px]">
        <span>La estimación de ingresos mostrada no contempla gastos personales como combustible o mantenimiento. Para conocer cómo calculamos tus ganancias, revisa la sección de </span>
        <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid underline cursor-pointer hover:text-[rgba(0,0,0,0.8)]">Preguntas frecuentes</span>.
      </p>
      
      <div className="absolute bg-white h-[89px] left-0 shadow-[0px_-2px_4px_0px_rgba(0,0,0,0.25)] top-[1356px] w-[1440px]" />
      <div className="absolute bg-[#0c3130] h-[52px] left-[103px] rounded-[20px] top-[1375px] w-[1234px]" />
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[46px] left-[719.5px] text-[20px] text-center text-nowrap text-white top-[1378px] translate-x-[-50%] whitespace-pre">
        Registrate como socio de IKNAL
      </p>
    </>
  );
}
