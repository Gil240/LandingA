import imgRectangle from "figma:asset/621bffb82fd52906562afbbcb44e3800fb5d28ff.png";
import svgPaths from "../imports/svg-sy4ndw7j4x";

function Logo() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] h-[24px] ml-[59px] mt-[15px] relative w-[89px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[588.51%] left-[-92.87%] max-w-none top-[-405.75%] w-[282.73%]" src={imgRectangle} />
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

function Facebook() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p6a67100} fill="black" fillOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}

function Instagram() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p39559c70} fill="black" fillOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}

function Twitter() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p20e7b7c0} fill="black" fillOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}

function FooterLinkColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="content-stretch flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium gap-[8px] items-start justify-center leading-[20px] relative shrink-0 text-[15px] w-[200px]">
      <p className="relative shrink-0 text-[rgba(0,0,0,0.8)] w-full">{title}</p>
      {links.map((link, i) => (
        <p key={i} className="relative shrink-0 text-[rgba(0,0,0,0.4)] w-full cursor-pointer transition-colors duration-300 hover:text-[rgba(0,0,0,0.7)]">{link}</p>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] items-start left-[62px] pb-[48px] pt-[96px] px-0 top-[5026px] w-[1344px]">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_-7.14%_-1px_-4.69%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1503 2">
            <g>
              <path d="M0 1L1503 1" stroke="url(#paint0_linear_footer)" strokeWidth="2" />
            </g>
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_footer" x1="751.5" x2="751.5" y1="1" y2="2">
                <stop stopColor="#1BC8C0" />
                <stop offset="0.5" stopColor="#6B4CFF" />
                <stop offset="1" stopColor="#1BC8C0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
        <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative self-stretch shrink-0">
          <Logo />
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0">
            <div className="cursor-pointer transition-all duration-300 hover:scale-110 hover:opacity-100">
              <Facebook />
            </div>
            <div className="cursor-pointer transition-all duration-300 hover:scale-110 hover:opacity-100">
              <Instagram />
            </div>
            <div className="cursor-pointer transition-all duration-300 hover:scale-110 hover:opacity-100">
              <Twitter />
            </div>
          </div>
        </div>
        
        <FooterLinkColumn
          title="Empresa"
          links={["Sobre IKNAL", "Cómo funciona", "Nuestro equipo", "Casos de éxito", "Únete al equipo"]}
        />
        <FooterLinkColumn
          title="Para Socios"
          links={["Requisitos", "Preguntas frecuentes", "Centro de ayuda", "Capacitación", "Calculadora de ganancias"]}
        />
        <FooterLinkColumn
          title="Legal"
          links={["Política de privacidad", "Términos y condiciones", "Aviso de privacidad"]}
        />
        <FooterLinkColumn
          title="Síguenos"
          links={["Facebook", "Instagram", "Twitter", "LinkedIn"]}
        />
      </div>
    </div>
  );
}