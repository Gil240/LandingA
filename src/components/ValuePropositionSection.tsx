import svgPaths from "../imports/svg-sy4ndw7j4x";

function ValuePropositionCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#0f3d3c] grow h-[318px] min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#0a2928] cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#1bc8c0]/20 group">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] h-[318px] items-start justify-center p-[32px] relative w-full">
          <div className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
            {icon}
          </div>
          <p className="-webkit-box font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[32px] max-w-[400px] min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[24px] text-white w-[min-content] transition-all duration-300 group-hover:translate-x-1">
            {title}
          </p>
          <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[20px] text-white w-[359px] transition-all duration-300 group-hover:text-white/90">
            {description}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#1bc8c0] border-solid inset-0 pointer-events-none rounded-[12px] transition-all duration-500 group-hover:border-[#6b4cff] group-hover:shadow-[0_0_20px_rgba(107,76,255,0.5)]" />
    </div>
  );
}

function RivetIconsSync() {
  return (
    <div className="relative shrink-0 size-[64px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g clipPath="url(#clip0_sync)">
          <path d={svgPaths.p1f2bd00} fill="white" />
        </g>
        <defs>
          <clipPath id="clip0_sync">
            <rect fill="white" height="64" width="64" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function RiBrainAi3Line() {
  return (
    <div className="relative shrink-0 size-[64px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g>
          <path d={svgPaths.p3b3db280} fill="white" />
        </g>
      </svg>
    </div>
  );
}

function Fa7SolidRoute() {
  return (
    <div className="relative shrink-0 size-[64px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g clipPath="url(#clip0_route)">
          <path d={svgPaths.p38639800} fill="white" />
        </g>
        <defs>
          <clipPath id="clip0_route">
            <rect fill="white" height="64" width="64" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export function ValuePropositionSection() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] items-start left-[48px] pb-[96px] pt-[64px] px-0 top-[1434px] w-[1344px]">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[52px] min-w-full relative shrink-0 text-[52px] text-[rgba(0,0,0,0.8)] w-[min-content]">
        ¿Por que registrarte como socio?
      </p>
      <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
        <ValuePropositionCard
          icon={<RivetIconsSync />}
          title="Maneja tu tiempo como quieras"
          description="Elige cuándo repartir o vender; tú decides tus horarios y ritmo de trabajo."
        />
        <ValuePropositionCard
          icon={<RiBrainAi3Line />}
          title="Gana más con cada conexión"
          description="Recibe ingresos por entregar, vender o conectar productos dentro de nuestra red local."
        />
        <ValuePropositionCard
          icon={<Fa7SolidRoute />}
          title="Soporte y acompañamiento constante"
          description="Te ayudamos en cada paso: dudas, capacitación, herramientas y crecimiento dentro del ecosistema IKNAL."
        />
      </div>
    </div>
  );
}