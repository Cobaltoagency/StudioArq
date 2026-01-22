import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { projects, categories } from "@/data/projects";
import {
  Compass,
  Ruler,
  Eye,
  PenTool,
  Home,
  Building2,
  HardHat,
  MessageSquare,
  Map,
  ArrowRight,
  Mail,
  MapPin,
  Instagram,
  Linkedin,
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

// Get 6 featured projects (first take featured ones, then fill with others)
const featuredProjects = [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured),
].slice(0, 6);

// Category label helper
const getCategoryLabel = (category: string) => {
  const found = categories.find((c) => c.value === category);
  return found ? found.label : category;
};

// Services data
const services = [
  {
    icon: PenTool,
    title: "Diseno Arquitectonico",
    description:
      "Proyectos residenciales y comerciales con identidad unica y atencion al detalle constructivo.",
  },
  {
    icon: Home,
    title: "Diseno de Interiores",
    description:
      "Espacios interiores que equilibran estetica, funcionalidad y confort.",
  },
  {
    icon: HardHat,
    title: "Direccion de Obra",
    description:
      "Supervision integral del proceso constructivo garantizando calidad y cumplimiento.",
  },
  {
    icon: MessageSquare,
    title: "Consultoria",
    description:
      "Asesoramiento experto en factibilidad, normativa y optimizacion de proyectos.",
  },
  {
    icon: Map,
    title: "Master Planning",
    description:
      "Planificacion urbana y desarrollo de masterplans para proyectos de gran escala.",
  },
];

// Proof bar stats
const proofStats = [
  { value: "+15", label: "anos" },
  { value: "+120", label: "proyectos" },
  { value: "8", label: "premios" },
  { value: "Publicado en", label: "AD, Dezeen" },
];

// Awards & Press
const awards = [
  "Bienal de Arquitectura 2023",
  "AD Magazine",
  "Dezeen",
  "Architectural Digest",
];

// Metrics
const metrics = [
  { value: "25,000 m2", label: "disenados" },
  { value: "12", label: "paises" },
  { value: "98%", label: "clientes satisfechos" },
];

const Index = () => {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-architecture.jpg"
            alt="Arquitectura moderna"
            className="w-full h-full object-cover"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.h1
              variants={fadeInUp}
              className="heading-display text-white mb-6"
            >
              Studio Arquitectura
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto mb-10"
            >
              Disenamos espacios que transforman la manera de vivir
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/proyectos" className="btn-primary bg-white text-black hover:bg-white/90">
                Ver Proyectos
              </Link>
              <Link to="/contacto" className="btn-secondary border-white text-white hover:bg-white hover:text-black">
                Contactar
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Proof Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm border-t border-white/10"
        >
          <div className="container-wide py-6">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4">
              {proofStats.map((stat, index) => (
                <div
                  key={index}
                  className="flex items-baseline gap-2 text-white"
                >
                  <span className="text-2xl md:text-3xl font-light">
                    {stat.value}
                  </span>
                  <span className="text-sm text-white/70">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* PROYECTOS DESTACADOS SECTION */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12 md:mb-16"
          >
            <motion.span variants={fadeIn} className="text-caption text-muted-foreground block mb-3">
              Portfolio
            </motion.span>
            <motion.h2 variants={fadeInUp} className="heading-section">
              Proyectos Seleccionados
            </motion.h2>
          </motion.div>

          {/* Asymmetric Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6"
          >
            {featuredProjects.map((project, index) => {
              // Asymmetric sizing: 0,3 are large (8 cols), 1,2,4,5 are small (4 cols)
              const isLarge = index === 0 || index === 3;
              const colSpan = isLarge ? "md:col-span-8" : "md:col-span-4";
              const aspectRatio = isLarge ? "aspect-[16/10]" : "aspect-[4/3]";

              return (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  className={`${colSpan} group`}
                >
                  <Link
                    to={`/proyectos/${project.slug}`}
                    className={`block relative ${aspectRatio} overflow-hidden bg-muted`}
                  >
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-500 flex items-end">
                      <div className="p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-caption text-white/70 block mb-2">
                          {getCategoryLabel(project.category)} / {project.year}
                        </span>
                        <h3 className="text-xl md:text-2xl text-white font-light">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Archive Link */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-12 text-center"
          >
            <Link
              to="/proyectos"
              className="btn-ghost inline-flex items-center gap-2 text-foreground/70 hover:text-foreground"
            >
              Ver archivo completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FILOSOFIA SECTION */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeIn} className="text-caption text-muted-foreground block mb-3">
                Nuestra Filosofia
              </motion.span>
              <motion.h2 variants={fadeInUp} className="heading-section mb-6">
                Arquitectura con proposito
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-body text-muted-foreground max-w-lg">
                Creemos que la arquitectura debe responder al contexto, mejorar la
                vida de quienes la habitan y perdurar en el tiempo. Cada proyecto
                es una oportunidad para explorar la relacion entre espacio, luz y
                materialidad.
              </motion.p>
            </motion.div>

            {/* Right Column - 3 Pillars */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-10"
            >
              {[
                {
                  icon: Compass,
                  number: "01",
                  title: "Concepto",
                  description:
                    "Cada proyecto nace de una idea clara que responde al lugar, al programa y a las aspiraciones del cliente.",
                },
                {
                  icon: Ruler,
                  number: "02",
                  title: "Ejecucion",
                  description:
                    "Transformamos conceptos en realidad con precision tecnica y gestion rigurosa del proceso constructivo.",
                },
                {
                  icon: Eye,
                  number: "03",
                  title: "Detalle",
                  description:
                    "La calidad se define en los detalles. Cuidamos cada union, cada material, cada terminacion.",
                },
              ].map((pillar) => (
                <motion.div
                  key={pillar.number}
                  variants={fadeInUp}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <span className="text-caption text-primary">{pillar.number}</span>
                  </div>
                  <div>
                    <h3 className="heading-subsection mb-2">{pillar.title}</h3>
                    <p className="text-body text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICIOS SECTION */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12 md:mb-16"
          >
            <motion.span variants={fadeIn} className="text-caption text-muted-foreground block mb-3">
              Lo que hacemos
            </motion.span>
            <motion.h2 variants={fadeInUp} className="heading-section">
              Servicios
            </motion.h2>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-8 border border-border hover:border-primary/30 transition-colors duration-300 group"
              >
                <service.icon className="w-8 h-8 text-primary mb-6 group-hover:text-accent transition-colors" />
                <h3 className="heading-subsection text-xl mb-3">{service.title}</h3>
                <p className="text-body text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-12 text-center"
          >
            <Link to="/contacto" className="btn-primary">
              Hablemos de tu proyecto
            </Link>
          </motion.div>
        </div>
      </section>

      {/* REPUTACION SECTION */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12 md:mb-16"
          >
            <motion.span variants={fadeIn} className="text-caption text-muted-foreground block mb-3">
              Trayectoria
            </motion.span>
            <motion.h2 variants={fadeInUp} className="heading-section">
              Reconocimientos
            </motion.h2>
          </motion.div>

          {/* Awards & Press */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16"
          >
            {awards.map((award, index) => (
              <motion.span
                key={index}
                variants={fadeIn}
                className="text-lg md:text-xl text-muted-foreground font-light"
              >
                {award}
              </motion.span>
            ))}
          </motion.div>

          {/* Testimonial */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light italic leading-relaxed text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              "La arquitectura de Studio Arquitectura logra ese equilibrio raro entre
              rigor conceptual y calidez habitable. Sus proyectos respiran."
            </blockquote>
            <cite className="block mt-6 text-sm text-muted-foreground not-italic">
              - Revista AD Magazine
            </cite>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <span className="block text-4xl md:text-5xl font-light mb-2">
                  {metric.value}
                </span>
                <span className="text-caption text-muted-foreground">
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL SECTION */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="heading-large mb-6">
              Transformemos tu vision en arquitectura
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-background/70 mb-10 font-light">
              Cada gran proyecto comienza con una conversacion. Contactanos para
              explorar como podemos dar forma a tu proxima idea.
            </motion.p>

            {/* Contact Info */}
            <motion.div
              variants={staggerContainer}
              className="flex flex-col md:flex-row justify-center items-center gap-8 mb-10"
            >
              <motion.a
                variants={fadeIn}
                href="mailto:hola@studioarquitectura.com"
                className="flex items-center gap-3 text-background/80 hover:text-background transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>hola@studioarquitectura.com</span>
              </motion.a>
              <motion.span
                variants={fadeIn}
                className="flex items-center gap-3 text-background/80"
              >
                <MapPin className="w-5 h-5" />
                <span>Montevideo, Uruguay</span>
              </motion.span>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              variants={staggerContainer}
              className="flex justify-center gap-6 mb-10"
            >
              <motion.a
                variants={fadeIn}
                href="#"
                className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                variants={fadeIn}
                href="#"
                className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
            </motion.div>

            {/* Final CTA */}
            <motion.div variants={fadeInUp}>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center px-10 py-4 bg-background text-foreground text-sm font-medium tracking-wide transition-all duration-300 hover:bg-background/90"
              >
                Iniciar Conversacion
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
