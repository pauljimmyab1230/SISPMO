import type { BadgeTone } from '@/components/common/badgeStatus'
import { projectTypeLabels } from '@/pages/proyectos/proyectosData'
import type { CarteraEstado, CarteraIniciativa, CarteraPrioridad, FuenteFinanciamiento } from '@/types'

export const carteraEstadoLabels: Record<CarteraEstado, string> = {
  registrado: 'Registrado',
  priorizado: 'Priorizado',
  aprobado: 'Aprobado',
  descartado: 'Descartado',
}

export const carteraEstadoTones: Record<CarteraEstado, BadgeTone> = {
  registrado: 'info',
  priorizado: 'warning',
  aprobado: 'success',
  descartado: 'danger',
}

export const carteraPrioridadLabels: Record<CarteraPrioridad, string> = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
}

export const carteraPrioridadTones: Record<CarteraPrioridad, BadgeTone> = {
  alta: 'danger',
  media: 'warning',
  baja: 'neutral',
}

export const fuenteLabels: Record<FuenteFinanciamiento, string> = {
  canon: 'Canon y Sobrecanon',
  recursos_ordinarios: 'Recursos Ordinarios',
  recursos_directamente: 'Recursos Directamente Recaudados',
  donaciones: 'Donaciones y Transferencias',
  endeudamiento: 'Operaciones Oficiales de Crédito',
}

export const tipoLabels = projectTypeLabels

export const mockIniciativas: CarteraIniciativa[] = [
  {
    id: 'c1',
    codigo: 'C-01-001',
    nombre: 'Sistema de riego en la comunidad de Huallanca',
    tipo: 'interno',
    fuente: 'canon',
    presupuesto: 850000,
    estado: 'registrado',
    prioridad: 'media',
    problema:
      'Déficit de agua para riego en la época de estiaje, reduciendo la productividad agrícola de 120 hectáreas.',
    descripcion:
      'Instalación de sistema de riego tecnificado con captación, conducción y distribución del recurso hídrico.',
    objetivo: 'Incrementar la eficiencia del uso del agua y la productividad agrícola de la comunidad.',
    beneficiarios: '1,200 familias dedicadas a la agricultura familiar',
    fechaRegistro: '2026-05-12',
  },
  {
    id: 'c2',
    codigo: 'C-01-002',
    nombre: 'Mejoramiento de centro de salud de Chavinillo',
    tipo: 'cooperacion',
    fuente: 'donaciones',
    presupuesto: 1200000,
    estado: 'priorizado',
    prioridad: 'alta',
    problema: 'Alta demanda insatisfecha de atención de salud de primer nivel en la zona.',
    descripcion: 'Ampliación y equipamiento del centro de salud para 10 camas de hospitalización.',
    objetivo: 'Mejorar la capacidad resolutiva del establecimiento de salud.',
    beneficiarios: '15,000 habitantes de la jurisdicción',
    fechaRegistro: '2026-04-03',
  },
  {
    id: 'c3',
    codigo: 'C-01-003',
    nombre: 'Construcción de puente vehicular sobre el río Huallaga',
    tipo: 'licitacion',
    fuente: 'endeudamiento',
    presupuesto: 2400000,
    estado: 'aprobado',
    prioridad: 'alta',
    problema: 'Aislamiento de centros poblados durante la crecida del río en temporada de lluvias.',
    descripcion: 'Construcción de puente vehicular de 120 m de longitud con accesos asfaltados.',
    objetivo: 'Garantizar la transitabilidad permanente y segura entre ambas márgenes del río.',
    beneficiarios: '25,000 habitantes de 8 centros poblados',
    fechaRegistro: '2025-11-20',
  },
  {
    id: 'c4',
    codigo: 'C-01-004',
    nombre: 'Electrificación de anexos rurales de Huayre',
    tipo: 'fondo_concursable',
    fuente: 'canon',
    presupuesto: 980000,
    estado: 'registrado',
    prioridad: 'baja',
    problema: 'Más del 60 % de las viviendas de los anexos no cuenta con servicio eléctrico.',
    descripcion: 'Extensión de redes primarias y secundarias de electrificación rural.',
    objetivo: 'Dotar de servicio eléctrico domiciliario a la población de los anexos.',
    beneficiarios: '650 viviendas rurales',
    fechaRegistro: '2026-06-18',
  },
  {
    id: 'c5',
    codigo: 'C-01-005',
    nombre: 'Ampliación de red de alcantarillado urbano',
    tipo: 'interno',
    fuente: 'recursos_ordinarios',
    presupuesto: 1750000,
    estado: 'priorizado',
    prioridad: 'media',
    problema: 'Vertimiento de aguas residuales sin tratamiento en zonas urbanas marginales.',
    descripcion: 'Ampliación de redes colectoras y conexiones domiciliarias de alcantarillado.',
    objetivo: 'Incrementar la cobertura de saneamiento y reducir la contaminación.',
    beneficiarios: '3,500 viviendas',
    fechaRegistro: '2026-03-25',
  },
  {
    id: 'c6',
    codigo: 'C-01-006',
    nombre: 'Construcción de losa multideportiva en el barrio Alto',
    tipo: 'cooperacion',
    fuente: 'recursos_directamente',
    presupuesto: 420000,
    estado: 'descartado',
    prioridad: 'baja',
    problema: 'Falta de espacios públicos recreativos para la juventud del barrio.',
    descripcion: 'Construcción de losa multideportiva techada y graderías.',
    objetivo: 'Promover el deporte y la recreación comunitaria.',
    beneficiarios: '2,000 jóvenes del barrio',
    fechaRegistro: '2025-09-10',
  },
  {
    id: 'c7',
    codigo: 'C-01-007',
    nombre: 'Rehabilitación de infraestructura educativa rural',
    tipo: 'fondo_concursable',
    fuente: 'donaciones',
    presupuesto: 1350000,
    estado: 'aprobado',
    prioridad: 'media',
    problema: 'Infraestructura escolar en riesgo estructural en 5 instituciones educativas.',
    descripcion: 'Rehabilitación y reforzamiento de módulos de aulas y servicios higiénicos.',
    objetivo: 'Brindar condiciones de seguridad y confort a los estudiantes.',
    beneficiarios: '1,800 estudiantes',
    fechaRegistro: '2025-12-05',
  },
  {
    id: 'c8',
    codigo: 'C-01-008',
    nombre: 'Sistema de agua potable para el caserío de San Luis',
    tipo: 'interno',
    fuente: 'canon',
    presupuesto: 900000,
    estado: 'registrado',
    prioridad: 'alta',
    problema: 'Consumo de agua no apta para el consumo humano proveniente de manantes no tratados.',
    descripcion: 'Construcción de captación, planta de tratamiento y redes de distribución de agua.',
    objetivo: 'Garantizar el acceso a agua segura de forma continua.',
    beneficiarios: '850 familias',
    fechaRegistro: '2026-07-02',
  },
]
