import imgImage from "figma:asset/3d22f8e8f38d212d5b12796c16f52347ef9d4bfa.png";

export function InfoBlocks() {
  return (
    <>
      {/* First Info Block */}
      <div className="absolute bg-white box-border content-stretch flex gap-[96px] h-[720px] items-center left-[49px] px-0 py-[48px] top-[3121px] w-[1344px]">
        <div className="basis-0 content-stretch flex flex-col gap-[32px] grow items-start min-h-px min-w-px relative shrink-0">
          <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[16px] items-start relative shrink-0 w-full">
            <p className="leading-[52px] relative shrink-0 text-[48px] text-[rgba(0,0,0,0.8)] w-full">
              ¿Qué vender? ¿Cómo empezar? ¡Te ayudamos!
            </p>
            <p className="leading-[32px] relative shrink-0 text-[24px] text-[rgba(0,0,0,0.4)] w-full">
              Te guiamos paso a paso para identificar productos populares en tu zona, entender cómo agregarlos y aprender a gestionarlos sin riesgos. Queremos que empieces bien desde el primer día.
            </p>
          </div>
          <div className="bg-gradient-to-b box-border content-stretch flex from-[#0f3d3c] items-center justify-center px-[24px] py-[12px] relative rounded-[8px] shrink-0 to-[#0a2928] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#0f3d3c]/50 hover:from-[#0f3d3c] hover:to-[#0c3130]">
            <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">
              Descubre Cómo
            </p>
          </div>
        </div>
        
        <div className="basis-0 bg-[#e7e2ff] grow h-[485px] min-h-px min-w-px relative rounded-[12px] shrink-0 overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-[#1bc8c0]/30">
          <div className="h-[485px] overflow-clip relative rounded-[inherit] w-full">
            <div className="absolute h-[415px] left-[93px] top-[34.5px] w-[986px]">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full transition-transform duration-700 group-hover:scale-110" src={imgImage} />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px] transition-all duration-500 group-hover:border-[#6b4cff]" />
        </div>
      </div>
      
      {/* Second Info Block */}
      <div className="absolute bg-white box-border content-stretch flex gap-[96px] h-[720px] items-center left-[49px] px-0 py-[48px] top-[3841px] w-[1344px]">
        <div className="basis-0 bg-[#bae8e7] grow h-[485px] min-h-px min-w-px relative rounded-[12px] shrink-0 overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-[#1bc8c0]/30">
          <div className="h-[485px] overflow-clip relative rounded-[inherit] w-full">
            <div className="absolute h-[415px] left-[-454px] top-[34.5px] w-[986px]">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full transition-transform duration-700 group-hover:scale-110" src={imgImage} />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px] transition-all duration-500 group-hover:border-[#6b4cff]" />
        </div>
        
        <div className="basis-0 content-stretch flex flex-col gap-[32px] grow items-start min-h-px min-w-px relative shrink-0">
          <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[16px] items-start relative shrink-0 w-full">
            <p className="leading-[52px] relative shrink-0 text-[48px] text-[rgba(0,0,0,0.8)] w-full">
              Preguntas Frecuentes
            </p>
            <p className="leading-[32px] relative shrink-0 text-[24px] text-[rgba(0,0,0,0.4)] w-full">
              Encuentra respuestas rápidas a las dudas más comunes sobre cómo trabajar y crecer dentro de IKNAL.
            </p>
          </div>
          <div className="bg-gradient-to-b box-border content-stretch flex from-[#0f3d3c] items-center justify-center px-[24px] py-[12px] relative rounded-[8px] shrink-0 to-[#0a2928] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#0f3d3c]/50 hover:from-[#0f3d3c] hover:to-[#0c3130]">
            <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">
              Descubre Más
            </p>
          </div>
        </div>
      </div>
    </>
  );
}