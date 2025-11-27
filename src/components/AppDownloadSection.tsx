import imgRectangle33 from "figma:asset/e194c023cad1a6e912ef45ea2cda8fc4b48a4eb1.png";

export function AppDownloadSection() {
  return (
    <>
      <div className="absolute h-[437px] left-0 top-[4536px] w-[1440px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[494.11%] left-0 max-w-none top-[-186.23%] w-full" src={imgRectangle33} />
        </div>
      </div>
      <div className="absolute bg-[rgba(0,0,0,0.4)] h-[437px] left-0 top-[4536px] w-[1440px]" />
      
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[49px] not-italic text-[48px] text-white top-[4613px] w-[462px]">
        La app para socios IKNAL
      </p>
      
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[32px] left-[49px] text-[24px] text-white top-[4743px] w-[559px]">
        Nuestra app es sencilla, clara y pensada para quienes mueven la economía local: socios repartidores y socios intermediarios.
      </p>
      
      <div className="absolute bg-gradient-to-b box-border content-stretch flex from-[#0f3d3c] items-center justify-center left-[49px] px-[24px] py-[12px] rounded-[8px] to-[#0a2928] top-[4853px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#0f3d3c]/50 hover:from-[#0f3d3c] hover:to-[#0c3130]">
        <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">
          Decargar
        </p>
      </div>
    </>
  );
}