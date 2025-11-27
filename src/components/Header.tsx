import imgRectangle from "figma:asset/621bffb82fd52906562afbbcb44e3800fb5d28ff.png";

function Logo() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[24px] ml-[59px] mt-[15px] relative w-[89px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[588. 51%] left-[-92.87%] max-w-none top-[-405.75%] w-[282.73%]" src={imgRectangle} />
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-[54px] ml-0 mt-0 relative w-[53px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[179.65%] left-[-117.14%] max-w-none top-[-25.26%] w-[332.86%]" src={imgRectangle} />
        </div>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <div 
      className="absolute bg-gradient-to-b from-[#0f3d3c] to-[#0a2928] h-[97px] left-0 top-0 w-[1440px]"
      style={{ zIndex: 9999 }}
      data-name="Header"
    >
      <SoftwareCompanyHeader />
      {/* Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]">
        <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 2">
          <path d="M0 1H1440" stroke="url(#paint0_linear_header)" strokeWidth="2" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_header" x1="0" x2="1440" y1="1" y2="1">
              <stop stopColor="#1BC8C0" />
              <stop offset="0. 5" stopColor="#6B4CFF" />
              <stop offset="1" stopColor="#1BC8C0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function SoftwareCompanyHeader() {
  return (
    <div className="relative box-border content-stretch flex items-center justify-between px-[48px] py-[16px] w-full h-full" data-name="Software Company Header">
      <Div />
      <ButtonGroup />
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex gap-[23px] items-center relative shrink-0" data-name="Div">
      <Logo />
      <PageLinks />
    </div>
  );
}

function ButtonGroup() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="buttonGroup">
      <p className="font-['Plus_Jakarta_Sans',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.8)] text-nowrap whitespace-pre cursor-pointer hover:text-white transition-colors duration-300">Log in</p>
      <ButtonFilledStandard />
    </div>
  );
}

function ButtonFilledStandard() {
  return (
    <div className="bg-gradient-to-r box-border content-stretch flex from-[#6b4cff] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0 to-[rgba(107,76,255,0.8)] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50" data-name="buttonFilledStandard">
      <p className="font-['Plus_Jakarta_Sans',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-nowrap text-white whitespace-pre">Unete gratis</p>
    </div>
  );
}

function PageLinks() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0" data-name="pageLinks">
      <PageLink label="Inicio" />
      <PageLink label="Sobre nosotros" />
      <PageLink label="Paquetes" />
      <PageLink label="Contacto" />
    </div>
  );
}

function PageLink({ label }: { label: string }) {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 cursor-pointer transition-all duration-300 hover:scale-105">
      <p className="font-['Plus_Jakarta_Sans',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0. 8)] text-nowrap whitespace-pre transition-colors duration-300 hover:text-white">
        {label}
      </p>
    </div>
  );
}