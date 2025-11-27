import imgRectangle29 from "figma:asset/f09f1849bd1fe881373fd779cf75b632987cc7d4.png";
import imgRectangle30 from "figma:asset/bec5950fc7d2d0aa193ba9284b29da05e6b7025c.png";

export function RoleCardsSection() {
  return (
    <>
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[58px] left-[43px] text-[52px] text-black top-[2032px] w-[966px]">
        Únete como Socio IKNAL y genera ingresos a tu ritmo
      </p>
      
      {/* Socio Intermediario Card */}
      <div className="absolute h-[483px] left-[72px] rounded-[20px] top-[2182px] w-[629px] overflow-hidden group cursor-pointer transition-transform duration-500 hover:scale-[1.02]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full transition-transform duration-700 group-hover:scale-110" src={imgRectangle29} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0)] h-[483px] left-[72px] rounded-[20px] to-[89.423%] to-[rgba(0,0,0,0.56)] top-[2182px] w-[629px] pointer-events-none transition-all duration-500 group-hover:to-[rgba(0,0,0,0.7)]" />
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[84px] left-[243px] text-[32px] text-center text-nowrap text-white top-[2424px] translate-x-[-50%] whitespace-pre pointer-events-none">
        Socio intermediario
      </p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[90px] text-[16px] text-white top-[2496px] w-[593px] pointer-events-none">
        Persona que conecta productos locales con clientes dentro de la red IKNAL. Su función es impulsar ventas, recomendar artículos y facilitar la distribución, ganando por cada producto vendido o conectado.
      </p>
      <div className="absolute bg-gradient-to-r from-[#6b4cff] h-[48px] left-[90px] rounded-[8px] to-[rgba(107,76,255,0.8)] top-[2581px] w-[264px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#6b4cff]/50 z-10">
        <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[24px] text-[20px] text-nowrap text-white top-[12px] whitespace-pre">
          Registrate como socio
        </p>
      </div>
      
      {/* Socio Repartidor Card */}
      <div className="absolute h-[483px] left-[738px] rounded-[20px] top-[2182px] w-[629px] overflow-hidden group cursor-pointer transition-transform duration-500 hover:scale-[1.02]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full transition-transform duration-700 group-hover:scale-110" src={imgRectangle30} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0)] h-[483px] left-[738px] rounded-[20px] to-[88.462%] to-[rgba(0,0,0,0.56)] top-[2182px] w-[629px] pointer-events-none transition-all duration-500 group-hover:to-[rgba(0,0,0,0.7)]" />
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[84px] left-[890px] text-[32px] text-center text-nowrap text-white top-[2424px] translate-x-[-50%] whitespace-pre pointer-events-none">
        Socio repartidor
      </p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[762px] text-[16px] text-white top-[2496px] w-[593px] pointer-events-none">
        Encargado de entregar productos de manera flexible y confiable. Trabaja con horarios a su ritmo, recibe ingresos por cada entrega realizada y forma parte del ecosistema que mueve la economía local.
      </p>
      <div className="absolute bg-gradient-to-r from-[#6b4cff] h-[48px] left-[762px] rounded-[8px] to-[rgba(107,76,255,0.8)] top-[2581px] w-[264px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#6b4cff]/50 z-10">
        <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[24px] text-[20px] text-nowrap text-white top-[12px] whitespace-pre">
          Registrate como socio
        </p>
      </div>
    </>
  );
}