// Project Types
export type Category = 'residential' | 'commercial' | 'hospitality' | 'urban' | 'interior';

export type ProjectStatus = 'built' | 'in-progress';

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  year: number;
  category: Category;
  area: number; // in m²
  status: ProjectStatus;
  description: string;
  challenge: string;
  solution: string;
  images: string[];
  featured: boolean;
  client?: string;
  team?: string[];
}

// Mock Data - 9 Projects for Architecture Portfolio
export const projects: Project[] = [
  // RESIDENTIAL (3)
  {
    id: '1',
    slug: 'casa-horizon',
    title: 'Casa Horizon',
    location: 'Punta del Este, Uruguay',
    year: 2023,
    category: 'residential',
    area: 450,
    status: 'built',
    description: 'Residencia contemporanea que dialoga con el paisaje costero mediante volumenes puros y materiales nobles. La casa se despliega en tres niveles escalonados que siguen la topografia natural de las dunas, creando una secuencia de espacios que enmarcan vistas panoramicas al oceano.',
    challenge: 'Integrar la arquitectura con las dunas existentes sin alterar el ecosistema fragil de la costa, manteniendo las visuales panoramicas desde todos los espacios habitables.',
    solution: 'Volumenes escalonados que siguen la topografia natural, con una estructura de hormigon visto que minimiza el impacto visual. Jardines nativos en cubierta que se fusionan con el paisaje dunar circundante.',
    images: [
      'https://picsum.photos/seed/horizon1/1200/800',
      'https://picsum.photos/seed/horizon2/1200/800',
      'https://picsum.photos/seed/horizon3/1200/800',
      'https://picsum.photos/seed/horizon4/1200/800'
    ],
    featured: true,
    client: 'Privado',
    team: ['Maria Fernandez', 'Carlos Mendez', 'Ana Torres']
  },
  {
    id: '2',
    slug: 'villa-serena',
    title: 'Villa Serena',
    location: 'Carmelo, Uruguay',
    year: 2022,
    category: 'residential',
    area: 320,
    status: 'built',
    description: 'Casa de fin de semana que reinterpreta la tipologia rural uruguaya con un lenguaje contemporaneo. Muros de ladrillo artesanal dialogan con grandes paños de vidrio que disuelven los limites entre interior y exterior.',
    challenge: 'Crear una residencia que respete la tradicion constructiva local mientras ofrece el confort y la luminosidad de la arquitectura contemporanea.',
    solution: 'Sistema de muros portantes de ladrillo con aparejos tradicionales combinados con estructura metalica liviana. Patios interiores que regulan el clima y conectan visualmente los distintos programas.',
    images: [
      'https://picsum.photos/seed/serena1/1200/800',
      'https://picsum.photos/seed/serena2/1200/800',
      'https://picsum.photos/seed/serena3/1200/800'
    ],
    featured: false,
    client: 'Familia Rodriguez',
    team: ['Maria Fernandez', 'Jorge Blanco']
  },
  {
    id: '3',
    slug: 'casa-piedra',
    title: 'Casa Piedra',
    location: 'Jose Ignacio, Uruguay',
    year: 2024,
    category: 'residential',
    area: 580,
    status: 'in-progress',
    description: 'Residencia que emerge del terreno rocoso como una extension natural del paisaje. La piedra local extraida durante la excavacion se reutiliza en muros y pavimentos, creando una continuidad material entre arquitectura y entorno.',
    challenge: 'Construir sobre un terreno de roca granítica con pendiente pronunciada, preservando los afloramientos rocosos mas significativos como elementos del proyecto.',
    solution: 'La casa se fragmenta en tres pabellones conectados por pasarelas de vidrio que flotan sobre las rocas. Los espacios interiores incorporan los afloramientos como elementos escultoricos naturales.',
    images: [
      'https://picsum.photos/seed/piedra1/1200/800',
      'https://picsum.photos/seed/piedra2/1200/800',
      'https://picsum.photos/seed/piedra3/1200/800',
      'https://picsum.photos/seed/piedra4/1200/800'
    ],
    featured: true,
    client: 'Privado'
  },

  // COMMERCIAL (2)
  {
    id: '4',
    slug: 'torre-nexus',
    title: 'Torre Nexus',
    location: 'Montevideo, Uruguay',
    year: 2023,
    category: 'commercial',
    area: 12500,
    status: 'built',
    description: 'Edificio de oficinas premium de 18 plantas que redefine el skyline de Montevideo. Su fachada de doble piel optimiza el consumo energetico mientras ofrece vistas ininterrumpidas de la bahia y la ciudad.',
    challenge: 'Diseñar un edificio corporativo de alta eficiencia energetica en un clima con amplitudes termicas significativas, sin comprometer la calidad espacial ni las vistas.',
    solution: 'Fachada ventilada de doble vidrio con proteccion solar automatizada. Nucleo descentrado que libera plantas diafanas y terrazas verdes cada cuatro niveles que actuan como pulmones del edificio.',
    images: [
      'https://picsum.photos/seed/nexus1/1200/800',
      'https://picsum.photos/seed/nexus2/1200/800',
      'https://picsum.photos/seed/nexus3/1200/800'
    ],
    featured: true,
    client: 'Grupo Inversor Atlas',
    team: ['Maria Fernandez', 'Roberto Silva', 'Laura Mendez', 'Diego Acosta']
  },
  {
    id: '5',
    slug: 'mercado-central',
    title: 'Mercado Central',
    location: 'Colonia del Sacramento, Uruguay',
    year: 2021,
    category: 'commercial',
    area: 2800,
    status: 'built',
    description: 'Rehabilitacion integral de un antiguo deposito portuario transformado en mercado gastronomico y espacio cultural. La intervencion respeta la estructura original de hierro y ladrillo mientras introduce elementos contemporaneos.',
    challenge: 'Adaptar una estructura industrial del siglo XIX a nuevos usos comerciales y culturales, cumpliendo normativas actuales sin perder el caracter patrimonial del edificio.',
    solution: 'Intervencion reversible que distingue claramente lo nuevo de lo existente. Insercion de un volumen de acero y vidrio bajo la nave principal que alberga cocinas y servicios, liberando el espacio perimetral para el publico.',
    images: [
      'https://picsum.photos/seed/mercado1/1200/800',
      'https://picsum.photos/seed/mercado2/1200/800',
      'https://picsum.photos/seed/mercado3/1200/800'
    ],
    featured: false,
    client: 'Municipalidad de Colonia',
    team: ['Maria Fernandez', 'Carlos Mendez']
  },

  // HOSPITALITY (2)
  {
    id: '6',
    slug: 'hotel-bahia',
    title: 'Hotel Bahia',
    location: 'Piriapolis, Uruguay',
    year: 2022,
    category: 'hospitality',
    area: 4200,
    status: 'built',
    description: 'Hotel boutique de 28 habitaciones que recupera un edificio Art Deco de los años 30. La intervencion conserva y pone en valor los elementos originales mientras introduce servicios contemporaneos con un diseño interior atemporal.',
    challenge: 'Actualizar un edificio historico protegido a estandares hoteleros internacionales, respetando la volumetria original y los elementos decorativos Art Deco.',
    solution: 'Consolidacion estructural invisible y redistribucion interior que maximiza las habitaciones con vista al mar. Restauracion artesanal de molduras, herrajes y vitrales originales integrados con mobiliario diseñado a medida.',
    images: [
      'https://picsum.photos/seed/bahia1/1200/800',
      'https://picsum.photos/seed/bahia2/1200/800',
      'https://picsum.photos/seed/bahia3/1200/800',
      'https://picsum.photos/seed/bahia4/1200/800'
    ],
    featured: false,
    client: 'Hoteles del Este S.A.',
    team: ['Maria Fernandez', 'Ana Torres', 'Patricia Vidal']
  },
  {
    id: '7',
    slug: 'restaurante-origen',
    title: 'Restaurante Origen',
    location: 'Garzon, Uruguay',
    year: 2023,
    category: 'hospitality',
    area: 380,
    status: 'built',
    description: 'Restaurante de cocina de autor integrado en un viñedo organico. El edificio se entierra parcialmente en la colina para mantener temperatura constante en la bodega, mientras el comedor se proyecta como un mirador sobre las viñas.',
    challenge: 'Crear un espacio gastronomico que conecte a los comensales con el origen de los productos, integrando bodega, cocina a la vista y comedor en una experiencia arquitectonica unitaria.',
    solution: 'Volumen semienterrado de hormigon para bodega y servicios, coronado por un pabellon de madera y vidrio que flota sobre el paisaje. Circulacion que atraviesa la bodega antes de llegar al comedor.',
    images: [
      'https://picsum.photos/seed/origen1/1200/800',
      'https://picsum.photos/seed/origen2/1200/800',
      'https://picsum.photos/seed/origen3/1200/800'
    ],
    featured: false,
    client: 'Bodega Garzon',
    team: ['Maria Fernandez', 'Jorge Blanco']
  },

  // URBAN (1)
  {
    id: '8',
    slug: 'parque-lineal-arroyo',
    title: 'Parque Lineal Arroyo',
    location: 'Maldonado, Uruguay',
    year: 2024,
    category: 'urban',
    area: 45000,
    status: 'in-progress',
    description: 'Recuperacion urbana de 3.5 km del cauce del Arroyo Maldonado, transformando un borde residual en un corredor verde que conecta barrios y ecosistemas. El proyecto incluye senderos, areas deportivas, humedales artificiales y equipamiento comunitario.',
    challenge: 'Transformar un curso de agua degradado y fragmentado por la urbanizacion en un espacio publico continuo que mejore la calidad ambiental y social de los barrios adyacentes.',
    solution: 'Sistema de humedales construidos que depuran el agua mientras crean habitats para fauna nativa. Red de senderos y puentes peatonales que conectan ambas margenes con nodos de actividad cada 500 metros.',
    images: [
      'https://picsum.photos/seed/parque1/1200/800',
      'https://picsum.photos/seed/parque2/1200/800',
      'https://picsum.photos/seed/parque3/1200/800',
      'https://picsum.photos/seed/parque4/1200/800'
    ],
    featured: false,
    client: 'Intendencia de Maldonado',
    team: ['Maria Fernandez', 'Roberto Silva', 'Laura Mendez', 'Paisajismo: Estudio Verde']
  },

  // INTERIOR (1)
  {
    id: '9',
    slug: 'loft-industrial',
    title: 'Loft Industrial',
    location: 'Montevideo, Uruguay',
    year: 2023,
    category: 'interior',
    area: 180,
    status: 'built',
    description: 'Transformacion de un antiguo taller mecanico en vivienda-estudio para un artista plastico. El proyecto preserva la estructura metalica original y el caracter industrial del espacio, insertando un volumen habitable que flota bajo la cubierta.',
    challenge: 'Crear una vivienda confortable y un estudio de arte funcional en un espacio industrial sin aislamiento termico ni divisiones, manteniendo la espacialidad y luz cenital originales.',
    solution: 'Caja de madera suspendida que contiene dormitorio y baño, liberando la planta baja para estar y estudio. Sistema de paneles moviles que permiten configuraciones flexibles segun las necesidades del artista.',
    images: [
      'https://picsum.photos/seed/loft1/1200/800',
      'https://picsum.photos/seed/loft2/1200/800',
      'https://picsum.photos/seed/loft3/1200/800'
    ],
    featured: false,
    client: 'Martin Reyes',
    team: ['Maria Fernandez', 'Ana Torres']
  }
];

// Helper functions
export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured);
};

export const getProjectsByCategory = (category: Category): Project[] => {
  return projects.filter(project => project.category === category);
};

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const categories: { value: Category; label: string }[] = [
  { value: 'residential', label: 'Residencial' },
  { value: 'commercial', label: 'Comercial' },
  { value: 'hospitality', label: 'Hospitalidad' },
  { value: 'urban', label: 'Urbano' },
  { value: 'interior', label: 'Interior' }
];
