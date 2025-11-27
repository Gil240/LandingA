import imgRectangle25 from "figma:asset/278f2c27db02af2a83a49bb4af3b7883a445c056.png";

export function HeroSection() {
  return (
    <>
      <div className="absolute h-[735px] left-0 top-[97px] w-[1440px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle25} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(196,196,196,0.05)] h-[735px] left-0 to-[80.373%] to-[rgba(0,0,0,0.67)] top-[97px] w-[1440px]" />
      
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[104px] left-[48px] text-[96px] text-white top-[148px] w-[966px]">
        Gana dinero conectando a tu comunidad
      </p>
      
      <div className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[32px] left-[48px] text-[24px] text-white top-[465px] w-[747px]">
        <p className="font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold mb-0">
          ¿Buscas ingresos flexibles como repartidor o intermediario?
        </p>
        <p>
          Únete a IKNAL y gana dinero entregando o conectando productos cuando quieras, dentro de una red colaborativa que impulsa la economía local.
        </p>
      </div>
      
      <div className="absolute bg-gradient-to-r from-[#6b4cff] h-[48px] left-[48px] rounded-[8px] to-[rgba(107,76,255,0.8)] top-[605px] w-[264px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#6b4cff]/50 group">
        <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[24px] text-[20px] text-nowrap text-white top-[12px] whitespace-pre">
          Registrate como socio
        </p>
      </div>
    </>
  );
}