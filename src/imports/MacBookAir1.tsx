import svgPaths from "./svg-sy4ndw7j4x";
import imgRectangle from "figma:asset/621bffb82fd52906562afbbcb44e3800fb5d28ff.png";
import imgImage from "figma:asset/3d22f8e8f38d212d5b12796c16f52347ef9d4bfa.png";
import imgRectangle25 from "figma:asset/278f2c27db02af2a83a49bb4af3b7883a445c056.png";
import imgRectangle29 from "figma:asset/f09f1849bd1fe881373fd779cf75b632987cc7d4.png";
import imgRectangle30 from "figma:asset/bec5950fc7d2d0aa193ba9284b29da05e6b7025c.png";
import imgRectangle33 from "figma:asset/e194c023cad1a6e912ef45ea2cda8fc4b48a4eb1.png";

function Logo() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Logo">
      <div className="[grid-area:1_/_1] h-[24px] ml-[59px] mt-[15px] relative w-[89px]" data-name="Rectangle">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[588.51%] left-[-92.87%] max-w-none top-[-405.75%] w-[282.73%]" src={imgRectangle} />
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-[54px] ml-0 mt-0 relative w-[53px]" data-name="Rectangle">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[179.65%] left-[-117.14%] max-w-none top-[-25.26%] w-[332.86%]" src={imgRectangle} />
        </div>
      </div>
    </div>
  );
}

function PageLink() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="pageLink1">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.8)] text-nowrap whitespace-pre">Inicio</p>
    </div>
  );
}

function PageLink1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="pageLink2">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.8)] text-nowrap whitespace-pre">Sobre nosotros</p>
    </div>
  );
}

function PageLink2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="pageLink3">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.8)] text-nowrap whitespace-pre">Paquetes</p>
    </div>
  );
}

function PageLink3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="pageLink4">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.8)] text-nowrap whitespace-pre">Contacto</p>
    </div>
  );
}

function PageLinks() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0" data-name="pageLinks">
      <PageLink />
      <PageLink1 />
      <PageLink2 />
      <PageLink3 />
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

function ButtonFilledStandard() {
  return (
    <div className="bg-gradient-to-r box-border content-stretch flex from-[#6b4cff] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0 to-[rgba(107,76,255,0.8)]" data-name="buttonFilledStandard">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-nowrap text-white whitespace-pre">Unete gratis</p>
    </div>
  );
}

function ButtonGroup() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="buttonGroup">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.8)] text-nowrap whitespace-pre">Log in</p>
      <ButtonFilledStandard />
    </div>
  );
}

function SoftwareCompanyHeader() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-between left-[48px] px-0 py-[16px] top-[6px] w-[1344px]" data-name="Software Company Header">
      <Div />
      <ButtonGroup />
      <div className="absolute bottom-[-4px] h-0 left-[-96px] right-[-96px]" data-name="divider">
        <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1536 2">
            <path d="M0 1H1536" id="divider" stroke="url(#paint0_linear_1_263)" strokeWidth="2" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_263" x1="768" x2="768" y1="1" y2="2">
                <stop stopColor="#1BC8C0" />
                <stop offset="0.5" stopColor="#6B4CFF" />
                <stop offset="1" stopColor="#1BC8C0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-gradient-to-b from-[#0f3d3c] h-[97px] left-0 overflow-clip to-[#0a2928] top-0 w-[1440px]" data-name="Header">
      <SoftwareCompanyHeader />
    </div>
  );
}

function ButtonMarketing() {
  return (
    <div className="absolute bg-gradient-to-r from-[#6b4cff] h-[48px] left-[48px] rounded-[8px] to-[rgba(107,76,255,0.8)] top-[605px] w-[264px]" data-name="buttonMarketing?">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[24px] text-[20px] text-nowrap text-white top-[12px] whitespace-pre">Registrate como socio</p>
    </div>
  );
}

function RivetIconsSync() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="rivet-icons:sync">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g clipPath="url(#clip0_1_288)" id="rivet-icons:sync">
          <path d={svgPaths.p1f2bd00} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_288">
            <rect fill="white" height="64" width="64" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ValuePropositionCard() {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#0f3d3c] grow h-[318px] min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#0a2928]" data-name="Value proposition card">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] h-[318px] items-start justify-center p-[32px] relative w-full">
          <RivetIconsSync />
          <p className="-webkit-box font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[32px] max-w-[400px] min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[24px] text-white w-[min-content]">Maneja tu tiempo como quieras</p>
          <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-white w-[359px]">Elige cuándo repartir o vender; tú decides tus horarios y ritmo de trabajo.</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function RiBrainAi3Line() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="ri:brain-ai-3-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="ri:brain-ai-3-line">
          <path d={svgPaths.p3b3db280} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ValuePropositionCard1() {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#0f3d3c] grow h-[318px] min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#0a2928]" data-name="Value proposition card">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] h-[318px] items-start justify-center p-[32px] relative w-full">
          <RiBrainAi3Line />
          <p className="-webkit-box font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[32px] max-w-[400px] min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[24px] text-white w-[min-content]">Gana más con cada conexión</p>
          <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-white w-[359px]">Recibe ingresos por entregar, vender o conectar productos dentro de nuestra red local.</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Fa7SolidRoute() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="fa7-solid:route">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g clipPath="url(#clip0_1_295)" id="fa7-solid:route">
          <path d={svgPaths.p38639800} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_295">
            <rect fill="white" height="64" width="64" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ValuePropositionCard2() {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#0f3d3c] grow h-[318px] min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#0a2928]" data-name="Value proposition card">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] h-[318px] items-start justify-center p-[32px] relative w-full">
          <Fa7SolidRoute />
          <p className="-webkit-box font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[32px] max-w-[400px] min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[24px] text-white w-[min-content]">Soporte y acompañamiento constante</p>
          <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-white w-[359px]">Te ayudamos en cada paso: dudas, capacitación, herramientas y crecimiento dentro del ecosistema IKNAL.</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="Row">
      <ValuePropositionCard />
      <ValuePropositionCard1 />
      <ValuePropositionCard2 />
    </div>
  );
}

function ValuePropositionCardsSection() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] items-start left-[48px] pb-[96px] pt-[64px] px-0 top-[1434px] w-[1344px]" data-name="Value Proposition Cards Section">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[52px] min-w-full relative shrink-0 text-[52px] text-[rgba(0,0,0,0.8)] w-[min-content]">¿Por que registrarte como socio?</p>
      <Row />
    </div>
  );
}

function ButtonMarketing1() {
  return (
    <div className="absolute bg-gradient-to-r from-[#6b4cff] h-[48px] left-[90px] rounded-[8px] to-[rgba(107,76,255,0.8)] top-[2581px] w-[264px]" data-name="buttonMarketing?">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[24px] text-[20px] text-nowrap text-white top-[12px] whitespace-pre">Registrate como socio</p>
    </div>
  );
}

function ButtonMarketing2() {
  return (
    <div className="absolute bg-gradient-to-r from-[#6b4cff] h-[48px] left-[762px] rounded-[8px] to-[rgba(107,76,255,0.8)] top-[2581px] w-[264px]" data-name="buttonMarketing?">
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] left-[24px] text-[20px] text-nowrap text-white top-[12px] whitespace-pre">Registrate como socio</p>
    </div>
  );
}

function WeuiArrowFilled() {
  return (
    <div className="h-[42.488px] relative w-[21.244px]" data-name="weui:arrow-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 43">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.pacdc0c0} fill="var(--fill-0, #6B4CFF)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function WeuiArrowFilled1() {
  return (
    <div className="h-[42.488px] relative w-[21.244px]" data-name="weui:arrow-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 43">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.pacdc0c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[252px] top-[2896px]">
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[252.67px] text-[16px] text-black top-[2928px] w-[930.812px]">18 años o más</p>
      <div className="absolute bg-clip-text bg-gradient-to-b font-['Inter:Bold',sans-serif] font-bold from-[#0f3d3c] h-[23px] leading-[normal] left-[252px] not-italic text-[20px] to-[#0a2928] top-[2896px] w-[661.088px]" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="mb-0">Requisitos</p>
        <p>&nbsp;</p>
      </div>
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[255.42px] not-italic text-[#878787] text-[20px] top-[2988px] w-[269.724px]">Documentación</p>
      <p className="absolute font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[normal] left-[255.42px] not-italic text-[#878787] text-[20px] top-[3056px] w-[342.003px]">{`Proceso de registro `}</p>
      <div className="absolute flex h-[21.244px] items-center justify-center left-[1135.02px] top-[2904.38px] w-[42.488px]" style={{ "--transform-inner-width": "21.234375", "--transform-inner-height": "42.484375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <WeuiArrowFilled />
        </div>
      </div>
      <div className="absolute flex h-[21.244px] items-center justify-center left-[1132.38px] top-[2984.38px] w-[42.488px]" style={{ "--transform-inner-width": "21.234375", "--transform-inner-height": "42.484375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          {[...Array(2).keys()].map((_, i) => (
            <WeuiArrowFilled1 key={i} />
          ))}
        </div>
      </div>
      <div className="absolute flex h-[21.244px] items-center justify-center left-[1132.38px] top-[3054.38px] w-[42.488px]" style={{ "--transform-inner-width": "21.234375", "--transform-inner-height": "42.484375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]" />
      </div>
      <div className="absolute h-0 left-[254.54px] top-[3030px] w-[933.458px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 934 1">
            <line id="Line 2" stroke="var(--stroke-0, #4B4B4B)" x2="933.458" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[252.75px] top-[2966px] w-[933.458px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 934 1">
            <line id="Line 2" stroke="var(--stroke-0, #4B4B4B)" x2="933.458" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[252px] top-[2896px]">
      <Group />
    </div>
  );
}

function TextContent() {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[16px] items-start relative shrink-0 w-full" data-name="textContent">
      <p className="leading-[52px] relative shrink-0 text-[48px] text-[rgba(0,0,0,0.8)] w-full">¿Qué vender? ¿Cómo empezar? ¡Te ayudamos!</p>
      <p className="leading-[32px] relative shrink-0 text-[24px] text-[rgba(0,0,0,0.4)] w-full">Te guiamos paso a paso para identificar productos populares en tu zona, entender cómo agregarlos y aprender a gestionarlos sin riesgos. Queremos que empieces bien desde el primer día.</p>
    </div>
  );
}

function ButtonLarge() {
  return (
    <div className="bg-gradient-to-b box-border content-stretch flex from-[#0f3d3c] items-center justify-center px-[24px] py-[12px] relative rounded-[8px] shrink-0 to-[#0a2928]" data-name="buttonLarge">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">Descubre Cómo</p>
    </div>
  );
}

function Div1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[32px] grow items-start min-h-px min-w-px relative shrink-0" data-name="div">
      <TextContent />
      <ButtonLarge />
    </div>
  );
}

function ImgPlaceholder() {
  return (
    <div className="basis-0 bg-[#e7e2ff] grow h-[485px] min-h-px min-w-px relative rounded-[12px] shrink-0" data-name="img placeholder">
      <div className="h-[485px] overflow-clip relative rounded-[inherit] w-full">
        <div className="absolute h-[415px] left-[93px] top-[34.5px] w-[986px]" data-name="Image">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function InfoBlockSizeLayout() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[96px] h-[720px] items-center left-[49px] px-0 py-[48px] top-[3121px] w-[1344px]" data-name="infoBlock{-size,layout}">
      <Div1 />
      <ImgPlaceholder />
    </div>
  );
}

function ImgPlaceholder1() {
  return (
    <div className="basis-0 bg-[#bae8e7] grow h-[485px] min-h-px min-w-px relative rounded-[12px] shrink-0" data-name="img placeholder">
      <div className="h-[485px] overflow-clip relative rounded-[inherit] w-full">
        <div className="absolute h-[415px] left-[-454px] top-[34.5px] w-[986px]" data-name="Image">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextContent1() {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[16px] items-start relative shrink-0 w-full" data-name="textContent">
      <p className="leading-[52px] relative shrink-0 text-[48px] text-[rgba(0,0,0,0.8)] w-full">Preguntas Frecuentes</p>
      <p className="leading-[32px] relative shrink-0 text-[24px] text-[rgba(0,0,0,0.4)] w-full">Encuentra respuestas rápidas a las dudas más comunes sobre cómo trabajar y crecer dentro de IKNAL.</p>
    </div>
  );
}

function ButtonLarge1() {
  return (
    <div className="bg-gradient-to-b box-border content-stretch flex from-[#0f3d3c] items-center justify-center px-[24px] py-[12px] relative rounded-[8px] shrink-0 to-[#0a2928]" data-name="buttonLarge">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">Descubre Más</p>
    </div>
  );
}

function Div2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[32px] grow items-start min-h-px min-w-px relative shrink-0" data-name="div">
      <TextContent1 />
      <ButtonLarge1 />
    </div>
  );
}

function InfoBlockSizeLayout1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[96px] h-[720px] items-center left-[49px] px-0 py-[48px] top-[3841px] w-[1344px]" data-name="infoBlock{-size,layout}">
      <ImgPlaceholder1 />
      <Div2 />
    </div>
  );
}

function ButtonLarge2() {
  return (
    <div className="absolute bg-gradient-to-b box-border content-stretch flex from-[#0f3d3c] items-center justify-center left-[49px] px-[24px] py-[12px] rounded-[8px] to-[#0a2928] top-[4853px]" data-name="buttonLarge">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[20px] text-nowrap text-white whitespace-pre">Decargar</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Frame">
      <div className="absolute inset-[-1px_-7.14%_-1px_-4.69%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1503 2">
          <g id="Frame">
            <path d="M0 1L1503 1" id="divider" stroke="url(#paint0_linear_1_255)" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_255" x1="751.5" x2="751.5" y1="1" y2="2">
              <stop stopColor="#1BC8C0" />
              <stop offset="0.5" stopColor="#6B4CFF" />
              <stop offset="1" stopColor="#1BC8C0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Logo1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Logo">
      <div className="[grid-area:1_/_1] h-[24px] ml-[59px] mt-[15px] relative w-[89px]" data-name="Rectangle">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[588.51%] left-[-92.87%] max-w-none top-[-405.75%] w-[282.73%]" src={imgRectangle} />
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-[54px] ml-0 mt-0 relative w-[53px]" data-name="Rectangle">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[179.65%] left-[-117.14%] max-w-none top-[-25.26%] w-[332.86%]" src={imgRectangle} />
        </div>
      </div>
    </div>
  );
}

function Facebook() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="facebook">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="facebook">
          <path d={svgPaths.p6a67100} fill="var(--fill-0, black)" fillOpacity="0.4" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Instagram() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="instagram">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="instagram">
          <path d={svgPaths.p39559c70} fill="var(--fill-0, black)" fillOpacity="0.4" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Twitter() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="twitter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="twitter">
          <path d={svgPaths.p20e7b7c0} fill="var(--fill-0, black)" fillOpacity="0.4" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Container">
      <Facebook />
      <Instagram />
      <Twitter />
    </div>
  );
}

function Logos() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative self-stretch shrink-0" data-name="logos">
      <Logo1 />
      <Container />
    </div>
  );
}

function FooterLinkColumn() {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[8px] items-start justify-center leading-[20px] relative shrink-0 text-[15px] w-[200px]" data-name="footerLinkColumn">
      <p className="relative shrink-0 text-[rgba(0,0,0,0.8)] w-full">Title</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Page link</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Page link</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Page link</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Page link</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Page link</p>
    </div>
  );
}

function FooterLinkColumn1() {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[8px] items-start justify-center leading-[20px] relative shrink-0 text-[15px] w-[200px]" data-name="footerLinkColumn">
      <p className="relative shrink-0 text-[rgba(0,0,0,0.8)] w-full">Resources</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Blog</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Help Center</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Contact</p>
    </div>
  );
}

function FooterLinkColumn2() {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[8px] items-start justify-center leading-[20px] relative shrink-0 text-[15px] w-[200px]" data-name="footerLinkColumn">
      <p className="relative shrink-0 text-[rgba(0,0,0,0.8)] w-full">Legal</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Privacy Policy</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Terms of Service</p>
    </div>
  );
}

function FooterLinkColumn3() {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[8px] items-start justify-center leading-[20px] relative shrink-0 text-[15px] w-[200px]" data-name="footerLinkColumn">
      <p className="relative shrink-0 text-[rgba(0,0,0,0.8)] w-full">Follow Us</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">LinkedIn</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Twitter</p>
      <p className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full">Facebook</p>
    </div>
  );
}

function PageLinks1() {
  return (
    <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full" data-name="pageLinks">
      <Logos />
      <FooterLinkColumn />
      <FooterLinkColumn1 />
      <FooterLinkColumn2 />
      <FooterLinkColumn3 />
    </div>
  );
}

function SoftwareCompanyFooter() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] items-start left-[62px] pb-[48px] pt-[96px] px-0 top-[5026px] w-[1344px]" data-name="Software Company Footer">
      <Frame />
      <PageLinks1 />
    </div>
  );
}

export default function MacBookAir() {
  return (
    <div className="bg-white relative size-full" data-name="MacBook Air - 1">
      <Header />
      <div className="absolute h-[735px] left-0 top-[97px] w-[1440px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle25} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(196,196,196,0.05)] h-[735px] left-0 to-[80.373%] to-[rgba(0,0,0,0.67)] top-[97px] w-[1440px]" />
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[104px] left-[48px] text-[96px] text-white top-[148px] w-[966px]">Gana dinero conectando a tu comunidad</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[84px] left-[720px] text-[52px] text-black text-center top-[897px] translate-x-[-50%] w-[966px]">Únete como Socio IKNAL y genera ingresos a tu ritmo</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[58px] left-[43px] text-[52px] text-black top-[2032px] w-[966px]">Únete como Socio IKNAL y genera ingresos a tu ritmo</p>
      <p className="absolute bg-clip-text bg-gradient-to-b font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold from-[#0f3d3c] leading-[84px] left-[67px] text-[52px] text-nowrap to-[#0a2928] top-[1184px] whitespace-pre" style={{ WebkitTextFillColor: "transparent" }}>
        6860 MNX
      </p>
      <p className="absolute bg-clip-text bg-gradient-to-b font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold from-[#0f3d3c] leading-[84px] left-[341px] text-[48px] text-nowrap to-[#0a2928] top-[1185px] whitespace-pre" style={{ WebkitTextFillColor: "transparent" }}>
        por semana
      </p>
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[84px] left-[233px] text-[32px] text-black text-center text-nowrap top-[1121px] translate-x-[-50%] whitespace-pre">Ganancias estimadas</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[46px] left-[125.5px] text-[20px] text-[rgba(0,0,0,0.8)] text-center text-nowrap top-[1258px] translate-x-[-50%] whitespace-pre">Aproximado</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[46px] left-[797.5px] text-[20px] text-[rgba(0,0,0,0.8)] text-center text-nowrap top-[1132px] translate-x-[-50%] whitespace-pre">Horas por semana</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[21px] left-[710px] text-[12px] text-[rgba(0,0,0,0.6)] top-[1284px] w-[663px]">
        <span>{`La estimación de ingresos mostrada no contempla gastos personales como combustible o mantenimiento. Para conocer cómo calculamos tus ganancias, revisa la sección de `}</span>
        <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid underline">Preguntas frecuentes</span>.
      </p>
      <ButtonMarketing />
      <div className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[32px] left-[48px] text-[24px] text-white top-[465px] w-[747px]">
        <p className="font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold mb-0">¿Buscas ingresos flexibles como repartidor o intermediario?</p>
        <p>Únete a IKNAL y gana dinero entregando o conectando productos cuando quieras, dentro de una red colaborativa que impulsa la economía local.</p>
      </div>
      <div className="absolute h-0 left-[709.99px] top-[1244.48px] w-[663.019px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-3px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 664 3">
            <line id="Line 22" stroke="url(#paint0_linear_1_282)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="661.519" y1="1.5" y2="1.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_282" x1="331.509" x2="331.509" y1="3" y2="4">
                <stop stopColor="#1BC8C0" />
                <stop offset="0.5" stopColor="#6B4CFF" />
                <stop offset="1" stopColor="#1BC8C0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[66px] items-center justify-center left-[1352px] top-[1178px] w-px" style={{ "--transform-inner-width": "66", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[269.132deg]">
          <div className="h-0 relative w-[66.008px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-3px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66 3">
                <line id="Line 23" stroke="url(#paint0_linear_1_291)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="64.5076" y1="1.5" y2="1.5" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_291" x1="33.0038" x2="33.0038" y1="3" y2="4">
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
      <div className="absolute left-[1331px] size-[42px] top-[1223px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
          <circle cx="21" cy="21" fill="url(#paint0_linear_1_284)" id="Ellipse 1" r="21" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_284" x1="21" x2="21" y1="0" y2="42">
              <stop stopColor="#1BC8C0" />
              <stop offset="0.5" stopColor="#6B4CFF" />
              <stop offset="1" stopColor="#1BC8C0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute h-[50px] left-[1214px] top-[1140px] w-[159px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 159 50">
          <path d={svgPaths.p3216e100} fill="url(#paint0_linear_1_286)" id="Rectangle 26" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_286" x1="79.5" x2="79.5" y1="0" y2="50">
              <stop stopColor="#0F3D3C" />
              <stop offset="1" stopColor="#0A2928" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[46px] left-[1293.5px] text-[20px] text-center text-nowrap text-white top-[1142px] translate-x-[-50%] whitespace-pre">50 productos</p>
      <div className="absolute bg-white h-[89px] left-0 shadow-[0px_-2px_4px_0px_rgba(0,0,0,0.25)] top-[1356px] w-[1440px]" />
      <div className="absolute bg-[#0c3130] h-[52px] left-[103px] rounded-[20px] top-[1375px] w-[1234px]" />
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[46px] left-[719.5px] text-[20px] text-center text-nowrap text-white top-[1378px] translate-x-[-50%] whitespace-pre">Registrate como socio de IKNAL</p>
      <ValuePropositionCardsSection />
      <div className="absolute h-[483px] left-[72px] rounded-[20px] top-[2182px] w-[629px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgRectangle29} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0)] h-[483px] left-[72px] rounded-[20px] to-[89.423%] to-[rgba(0,0,0,0.56)] top-[2182px] w-[629px]" />
      <div className="absolute h-[483px] left-[738px] rounded-[20px] top-[2182px] w-[629px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgRectangle30} />
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0)] h-[483px] left-[738px] rounded-[20px] to-[88.462%] to-[rgba(0,0,0,0.56)] top-[2182px] w-[629px]" />
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[84px] left-[243px] text-[32px] text-center text-nowrap text-white top-[2424px] translate-x-[-50%] whitespace-pre">Socio intermediario</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[304px] text-[16px] text-black text-center text-nowrap top-[2829px] translate-x-[-50%] whitespace-pre">Intermediario</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[426px] text-[16px] text-black text-center text-nowrap top-[2829px] translate-x-[-50%] whitespace-pre">Repartidor</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[90px] text-[16px] text-white top-[2496px] w-[593px]">Persona que conecta productos locales con clientes dentro de la red IKNAL. Su función es impulsar ventas, recomendar artículos y facilitar la distribución, ganando por cada producto vendido o conectado.</p>
      <ButtonMarketing1 />
      <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[84px] left-[890px] text-[32px] text-center text-nowrap text-white top-[2424px] translate-x-[-50%] whitespace-pre">Socio repartidor</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[26px] left-[762px] text-[16px] text-white top-[2496px] w-[593px]">Encargado de entregar productos de manera flexible y confiable. Trabaja con horarios a su ritmo, recibe ingresos por cada entrega realizada y forma parte del ecosistema que mueve la economía local.</p>
      <ButtonMarketing2 />
      <div className="absolute h-0 left-[255px] top-[2859px] w-[936px]">
        <div className="absolute inset-[-4px_-0.43%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 944 8">
            <path d="M4 4H940" id="Line 24" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeOpacity="0.3" strokeWidth="8" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[255px] top-[2858px] w-[100px]">
        <div className="absolute inset-[-4px_-4%]" style={{ "--stroke-0": "rgba(12, 49, 48, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 108 8">
            <path d="M4 4H104" id="Line 25" stroke="var(--stroke-0, #0C3130)" strokeLinecap="round" strokeWidth="8" />
          </svg>
        </div>
      </div>
      <Group1 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[719.5px] not-italic text-[48px] text-black text-center text-nowrap top-[2734px] translate-x-[-50%] whitespace-pre">Requisitos de registro</p>
      <InfoBlockSizeLayout />
      <InfoBlockSizeLayout1 />
      <div className="absolute h-[437px] left-0 top-[4536px] w-[1440px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[494.11%] left-0 max-w-none top-[-186.23%] w-full" src={imgRectangle33} />
        </div>
      </div>
      <div className="absolute bg-[rgba(0,0,0,0.4)] h-[437px] left-0 top-[4536px] w-[1440px]" />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[49px] not-italic text-[48px] text-white top-[4613px] w-[462px]">La app para socios IKNAL</p>
      <p className="absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[32px] left-[49px] text-[24px] text-white top-[4743px] w-[559px]">Nuestra app es sencilla, clara y pensada para quienes mueven la economía local: socios repartidores y socios intermediarios.</p>
      <ButtonLarge2 />
      <SoftwareCompanyFooter />
    </div>
  );
}