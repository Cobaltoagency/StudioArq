import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import {
  PenTool,
  Home,
  HardHat,
  MessageSquare,
  Map,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Services data with detailed information
const services = [
  {
    id: "diseno-arquitectonico",
    icon: PenTool,
    title: "Diseno Arquitectonico",
    description:
      "Desarrollamos proyectos arquitectonicos completos, desde la conceptualizacion inicial hasta la documentacion ejecutiva lista para construccion. Nuestro enfoque integra funcionalidad, estetica y sostenibilidad en cada decision de diseno.",
    process: [
      {
        name: "Programa",
        detail: "Analisis de necesidades, requerimientos y objetivos del proyecto",
      },
      {
        name: "Concepto",
        detail: "Exploracion de ideas, referencias y direccion creativa",
      },
      {
        name: "Anteproyecto",
        detail: "Desarrollo de plantas, cortes, fachadas y visualizaciones 3D",
      },
      {
        name: "Proyecto Ejecutivo",
        detail: "Documentacion tecnica completa para permisos y construccion",
      },
    ],
    deliverables: [
      "Planos arquitectonicos completos",
      "Renders y visualizaciones 3D",
      "Maquetas conceptuales",
      "Especificaciones tecnicas",
      "Memorias descriptivas",
    ],
  },
  {
    id: "diseno-interiores",
    icon: Home,
    title: "Diseno de Interiores",
    description:
      "Creamos espacios interiores personalizados que reflejan la identidad de cada cliente. Desde la seleccion de materiales y mobiliario hasta el diseno de elementos a medida, cuidamos cada detalle para lograr ambientes unicos y funcionales.",
    process: [
      {
        name: "Relevamiento",
        detail: "Estudio del espacio existente y necesidades del usuario",
      },
      {
        name: "Concepto Interior",
        detail: "Paleta de materiales, colores y estilo general",
      },
      {
        name: "Desarrollo",
        detail: "Diseno de layouts, mobiliario y elementos decorativos",
      },
      {
        name: "Especificaciones",
        detail: "Fichas tecnicas, proveedores y presupuestos",
      },
    ],
    deliverables: [
      "Planos de interiorismo",
      "Paletas de materiales y colores",
      "Diseno de mobiliario a medida",
      "Especificaciones de iluminacion",
      "Coordinacion con proveedores",
    ],
  },
  {
    id: "direccion-obra",
    icon: HardHat,
    title: "Direccion de Obra",
    description:
      "Supervisamos integralmente el proceso constructivo para garantizar que el proyecto se ejecute conforme a los planos, especificaciones y estandares de calidad establecidos. Gestionamos tiempos, costos y comunicacion con todos los actores involucrados.",
    process: [
      {
        name: "Planificacion",
        detail: "Cronograma de obra, seleccion de contratistas",
      },
      {
        name: "Supervision",
        detail: "Visitas periodicas, control de calidad y avance",
      },
      {
        name: "Coordinacion",
        detail: "Gestion de proveedores y resolucion de imprevistos",
      },
      {
        name: "Entrega",
        detail: "Verificacion final y documentacion as-built",
      },
    ],
    deliverables: [
      "Informes de avance periodicos",
      "Control de presupuesto",
      "Bitacora de obra",
      "Certificaciones de calidad",
      "Planos as-built",
    ],
  },
  {
    id: "consultoria",
    icon: MessageSquare,
    title: "Consultoria",
    description:
      "Brindamos asesoramiento experto en todas las etapas de un proyecto inmobiliario. Desde estudios de factibilidad hasta analisis normativos, ayudamos a tomar decisiones informadas que optimicen la inversion y viabilidad de cada emprendimiento.",
    process: [
      {
        name: "Diagnostico",
        detail: "Evaluacion inicial del terreno o proyecto existente",
      },
      {
        name: "Analisis",
        detail: "Estudio de normativas, restricciones y potencial",
      },
      {
        name: "Propuestas",
        detail: "Alternativas de desarrollo y recomendaciones",
      },
      {
        name: "Informe",
        detail: "Documentacion completa con conclusiones",
      },
    ],
    deliverables: [
      "Estudios de factibilidad",
      "Analisis de normativa aplicable",
      "Evaluacion de terrenos",
      "Informes de due diligence",
      "Estrategias de desarrollo",
    ],
  },
  {
    id: "master-planning",
    icon: Map,
    title: "Master Planning",
    description:
      "Desarrollamos planes maestros para proyectos de gran escala, incluyendo urbanizaciones, campus corporativos y desarrollos de uso mixto. Integramos estrategias de movilidad, espacio publico y sostenibilidad en visiones de largo plazo.",
    process: [
      {
        name: "Vision",
        detail: "Definicion de objetivos y alcance del masterplan",
      },
      {
        name: "Analisis Territorial",
        detail: "Estudio del contexto urbano, ambiental y social",
      },
      {
        name: "Propuesta Urbana",
        detail: "Zonificacion, conectividad y espacio publico",
      },
      {
        name: "Implementacion",
        detail: "Fases de desarrollo y lineamientos de diseno",
      },
    ],
    deliverables: [
      "Masterplan general",
      "Estudios de impacto",
      "Lineamientos de diseno",
      "Estrategias de etapamiento",
      "Manuales de imagen urbana",
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* HEADER SECTION */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.span
              variants={fadeIn}
              className="text-caption text-muted-foreground block mb-3"
            >
              Lo que hacemos
            </motion.span>
            <motion.h1 variants={fadeInUp} className="heading-display mb-6">
              Servicios
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed"
            >
              Acompanamos cada proyecto desde la idea inicial hasta su
              materializacion. Nuestro enfoque integral combina creatividad,
              rigor tecnico y atencion al detalle para transformar visiones en
              espacios habitables de calidad excepcional.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTIONS */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${
            index % 2 === 0 ? "bg-background" : "bg-secondary"
          }`}
        >
          <div className="container-wide">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
            >
              {/* Left Column - Info */}
              <div>
                <motion.div
                  variants={fadeInUp}
                  className="flex items-center gap-4 mb-6"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-caption text-muted-foreground">
                    0{index + 1}
                  </span>
                </motion.div>

                <motion.h2
                  variants={fadeInUp}
                  className="heading-section mb-6"
                >
                  {service.title}
                </motion.h2>

                <motion.p
                  variants={fadeInUp}
                  className="text-body text-muted-foreground mb-8"
                >
                  {service.description}
                </motion.p>

                {/* Process Steps */}
                <motion.div variants={staggerContainer} className="space-y-4">
                  <motion.h3
                    variants={fadeIn}
                    className="text-sm font-medium text-foreground/70 uppercase tracking-wider mb-4"
                  >
                    Proceso
                  </motion.h3>
                  {service.process.map((step, stepIndex) => (
                    <motion.div
                      key={stepIndex}
                      variants={fadeInUp}
                      className="flex gap-4 items-start"
                    >
                      <span className="text-xs font-medium text-primary mt-1">
                        {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <span className="font-medium text-foreground">
                          {step.name}
                        </span>
                        <span className="text-muted-foreground"> - {step.detail}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right Column - Deliverables */}
              <motion.div variants={fadeInUp}>
                <div className="bg-background border border-border p-8 lg:p-10">
                  <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider mb-6">
                    Entregables
                  </h3>
                  <ul className="space-y-4">
                    {service.deliverables.map((deliverable, dIndex) => (
                      <li key={dIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA SECTION */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="heading-large mb-6">
              Solicitar propuesta
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-background/70 mb-10 font-light"
            >
              Cada proyecto es unico. Contactanos para discutir tus necesidades
              y recibir una propuesta personalizada.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-background text-foreground text-sm font-medium tracking-wide transition-all duration-300 hover:bg-background/90"
              >
                Contactar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
