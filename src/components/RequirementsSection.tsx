import { useState } from "react";
import { 
  Accordion, 
  AccordionSummary, 
  AccordionDetails,
  styled 
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

type RoleType = 'intermediario' | 'repartidor';

interface RequirementData {
  requisitos: string;
  documentacion: string;
  procesoRegistro: string;
}

const requirementsData: Record<RoleType, RequirementData> = {
  intermediario: {
    requisitos: "18 años o más",
    documentacion: "INE/IFE vigente, comprobante de domicilio, RFC (opcional)",
    procesoRegistro: "Registro en línea → Verificación de documentos → Capacitación inicial"
  },
  repartidor: {
    requisitos: "18 años o más, licencia de conducir vigente, vehículo propio",
    documentacion: "INE/IFE vigente, licencia de conducir, tarjeta de circulación, seguro del vehículo",
    procesoRegistro: "Registro en línea → Verificación de documentos → Verificación de vehículo → Capacitación"
  }
};

// Styled Components para mantener tu diseño
const StyledAccordion = styled(Accordion)({
  boxShadow: 'none',
  borderBottom: '1px solid #4B4B4B',
  '&:before': {
    display: 'none',
  },
  '&. Mui-expanded': {
    margin: 0,
  },
});

const StyledAccordionSummary = styled(AccordionSummary)({
  padding: '0',
  minHeight: '48px',
  '&.Mui-expanded': {
    minHeight: '48px',
  },
  '& .MuiAccordionSummary-content': {
    margin: '12px 0',
    '&. Mui-expanded': {
      margin: '12px 0',
    },
  },
});

const StyledAccordionDetails = styled(AccordionDetails)({
  padding: '0 0 16px 0',
});

export function RequirementsSection() {
  const [selectedRole, setSelectedRole] = useState<RoleType>('intermediario');
  const [expandedPanel, setExpandedPanel] = useState<string | false>('requisitos');

  const currentData = requirementsData[selectedRole];

  const handleChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedPanel(isExpanded ? panel : false);
  };

  return (
    <div className="absolute left-[252px] top-[2734px] w-[936px]">
      {/* Título principal */}
      <p className="font-['Inter',sans-serif] font-normal text-[48px] text-black text-center mb-[40px]">
        Requisitos de registro
      </p>

      {/* Tabs */}
      <div className="relative mb-[40px]">
        {/* Tab Buttons */}
        <div className="flex gap-[32px] pb-[16px]">
          <button
            className="font-['Plus_Jakarta_Sans',sans-serif] text-[16px] cursor-pointer transition-all duration-300 hover:scale-105 bg-transparent border-none"
            style={{
              color: selectedRole === 'intermediario' ? 'black' : 'rgba(0,0,0,0.4)',
              fontWeight: selectedRole === 'intermediario' ? 600 : 400
            }}
            onClick={() => setSelectedRole('intermediario')}
          >
            Intermediario
          </button>
          <button
            className="font-['Plus_Jakarta_Sans',sans-serif] text-[16px] cursor-pointer transition-all duration-300 hover:scale-105 bg-transparent border-none"
            style={{
              color: selectedRole === 'repartidor' ? 'black' : 'rgba(0,0,0,0.4)',
              fontWeight: selectedRole === 'repartidor' ?  600 : 400
            }}
            onClick={() => setSelectedRole('repartidor')}
          >
            Repartidor
          </button>
        </div>

        {/* Tab Line Background */}
        <div className="absolute bottom-0 left-0 w-full h-[4px] bg-black/20 rounded-full" />
        
        {/* Active Tab Indicator */}
        <div 
          className="absolute bottom-0 h-[4px] bg-[#0C3130] rounded-full transition-all duration-500 ease-out"
          style={{ 
            left: selectedRole === 'intermediario' ? '0px' : '132px',
            width: selectedRole === 'intermediario' ?  '95px' : '75px'
          }}
        />
      </div>

      {/* Acordeones */}
      <div className="border-t border-[#4B4B4B]">
        {/* Requisitos */}
        <StyledAccordion 
          expanded={expandedPanel === 'requisitos'} 
          onChange={handleChange('requisitos')}
        >
          <StyledAccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#6B4CFF' }} />}
          >
            <p 
              className="bg-clip-text bg-gradient-to-b from-[#0f3d3c] to-[#0a2928] font-['Inter',sans-serif] font-bold text-[20px]"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              Requisitos
            </p>
          </StyledAccordionSummary>
          <StyledAccordionDetails>
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal leading-[26px] text-[16px] text-black">
              {currentData.requisitos}
            </p>
          </StyledAccordionDetails>
        </StyledAccordion>

        {/* Documentación */}
        <StyledAccordion 
          expanded={expandedPanel === 'documentacion'} 
          onChange={handleChange('documentacion')}
        >
          <StyledAccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#878787' }} />}
          >
            <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-[#878787]">
              Documentación
            </p>
          </StyledAccordionSummary>
          <StyledAccordionDetails>
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal leading-[26px] text-[16px] text-black">
              {currentData.documentacion}
            </p>
          </StyledAccordionDetails>
        </StyledAccordion>

        {/* Proceso de registro */}
        <StyledAccordion 
          expanded={expandedPanel === 'proceso'} 
          onChange={handleChange('proceso')}
        >
          <StyledAccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: '#878787' }} />}
          >
            <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-[#878787]">
              Proceso de registro
            </p>
          </StyledAccordionSummary>
          <StyledAccordionDetails>
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal leading-[26px] text-[16px] text-black">
              {currentData.procesoRegistro}
            </p>
          </StyledAccordionDetails>
        </StyledAccordion>
      </div>
    </div>
  );
}