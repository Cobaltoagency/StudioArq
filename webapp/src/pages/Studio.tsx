import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight } from "lucide-react";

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

// Team members data
const teamMembers = [
  {
    id: 1,
    name: "Martin Alvarez",
    role: "Fundador & Director",
    bio: "Arquitecto por la Universidad de Buenos Aires, lidera el estudio desde 2008.",
    image: "https://picsum.photos/seed/team1/400/500",
  },
  {
    id: 2,
    name: "Lucia Fernandez",
    role: "Co-Fundadora & Directora Creativa",
    bio: "Especialista en diseno sustentable y materiales innovadores.",
    image: "https://picsum.photos/seed/team2/400/500",
  },
  {
    id: 3,
    name: "Santiago Moreno",
    role: "Director de Diseno",
    bio: "Responsable de la vision estetica y conceptual de cada proyecto.",
    image: "https://picsum.photos/seed/team3/400/500",
  },
  {
    id: 4,
    name: "Camila Ortiz",
    role: "Directora de Proyectos",
    bio: "Coordina la ejecucion y supervisa el cumplimiento de plazos y calidad.",
    image: "https://picsum.photos/seed/team4/400/500",
  },
  {
    id: 5,
    name: "Andres Gutierrez",
    role: "Arquitecto Senior",
    bio: "Especializado en proyectos residenciales de alta complejidad.",
    image: "https://picsum.photos/seed/team5/400/500",
  },
  {
    id: 6,
    name: "Valeria Castro",
    role: "Directora de Interiores",
    bio: "Lidera el area de diseno interior y seleccion de materiales.",
    image: "https://picsum.photos/seed/team6/400/500",
  },
];

// Methodology steps
const methodologySteps = [
  {
    number: "01",
    title: "Escucha",
    description: "Entender el contexto y necesidades del cliente y el sitio.",
  },
  {
    number: "02",
    title: "Concepto",
    description: "Desarrollar la idea arquitectonica que guiara el proyecto.",
  },
  {
    number: "03",
    title: "Desarrollo",
    description: "Documentacion tecnica detallada y coordinacion de especialidades.",
  },
  {
    number: "04",
    title: "Construccion",
    description: "Direccion y supervision integral de la obra.",
  },
  {
    number: "05",
    title: "Entrega",
    description: "Acompanamiento post-ocupacion y ajustes finales.",
  },
];

// Awards and press data
const awards = [
  { title: "Bienal de Arquitectura Argentina", year: "2023" },
  { title: "Premio SCA - Categoria Residencial", year: "2022" },
  { title: "Architectural Digest - Top 50 Estudios", year: "2021" },
  { title: "Dezeen Awards - Mencion Honorifica", year: "2020" },
  { title: "Publicacion AD Magazine", year: "2019" },
  { title: "Premio Vivienda CAPBA", year: "2018" },
];

// Key stats
const stats = [
  { value: "15", label: "anos" },
  { value: "120+", label: "proyectos" },
  { value: "35", label: "profesionales" },
];

const Studio = () => {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/studio-hero/1920/1080"
            alt="Estudio de arquitectura"
            className="w-full h-full object-cover"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24">
          <div className="container-wide">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span
                variants={fadeIn}
                className="text-caption text-white/70 block mb-4"
              >
                Sobre Nosotros
              </motion.span>
              <motion.h1
                variants={fadeInUp}
                className="heading-large text-white"
              >
                El Estudio
              </motion.h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HISTORIA + VISION SECTION */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column - Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.span
                variants={fadeIn}
                className="text-caption text-muted-foreground block mb-4"
              >
                Nuestra Historia
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="heading-section mb-6"
              >
                Arquitectura con intencion
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-body text-muted-foreground mb-6"
              >
                Fundado en 2008 en Buenos Aires, Studio Arquitectura nacio de la
                conviccion de que cada proyecto es una oportunidad para crear
                espacios que mejoren la vida de las personas. Durante mas de una
                decada, hemos desarrollado una practica que equilibra rigor
                tecnico con sensibilidad contextual.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-body text-muted-foreground mb-8"
              >
                Nuestra vision se centra en la arquitectura como respuesta al
                lugar, al clima y a las necesidades reales de quienes habitaran
                el espacio. Creemos en el detalle constructivo, la luz natural y
                los materiales honestos como herramientas fundamentales del
                diseno.
              </motion.p>

              {/* Stats */}
              <motion.div
                variants={staggerContainer}
                className="flex flex-wrap gap-8 md:gap-12"
              >
                {stats.map((stat, index) => (
                  <motion.div key={index} variants={fadeInUp}>
                    <span className="block text-3xl md:text-4xl font-light">
                      {stat.value}
                    </span>
                    <span className="text-caption text-muted-foreground">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <img
                src="https://picsum.photos/seed/studio-office/800/1000"
                alt="Oficina del estudio"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* EQUIPO SECTION */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12 md:mb-16"
          >
            <motion.span
              variants={fadeIn}
              className="text-caption text-muted-foreground block mb-3"
            >
              Quienes Somos
            </motion.span>
            <motion.h2 variants={fadeInUp} className="heading-section">
              Nuestro Equipo
            </motion.h2>
          </motion.div>

          {/* Team Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                variants={fadeInUp}
                className="group"
              >
                {/* Photo */}
                <div className="relative aspect-[4/5] overflow-hidden bg-muted mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                {/* Info */}
                <h3 className="heading-subsection text-xl mb-1">
                  {member.name}
                </h3>
                <p className="text-caption text-primary mb-2">{member.role}</p>
                <p className="text-body text-muted-foreground text-sm">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* METODOLOGIA SECTION */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12 md:mb-16"
          >
            <motion.span
              variants={fadeIn}
              className="text-caption text-muted-foreground block mb-3"
            >
              Proceso
            </motion.span>
            <motion.h2 variants={fadeInUp} className="heading-section">
              Como Trabajamos
            </motion.h2>
          </motion.div>

          {/* Methodology Timeline */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="relative"
          >
            {/* Timeline line - hidden on mobile */}
            <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-border" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={fadeInUp}
                  className="relative"
                >
                  {/* Number circle */}
                  <div className="flex md:justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center relative z-10">
                      <span className="text-lg font-light">{step.number}</span>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="md:text-center">
                    <h3 className="heading-subsection text-xl mb-2">
                      {step.title}
                    </h3>
                    <p className="text-body text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PREMIOS Y PRENSA SECTION */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12 md:mb-16"
          >
            <motion.span
              variants={fadeIn}
              className="text-caption text-muted-foreground block mb-3"
            >
              Trayectoria
            </motion.span>
            <motion.h2 variants={fadeInUp} className="heading-section">
              Reconocimientos
            </motion.h2>
          </motion.div>

          {/* Awards Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {awards.map((award, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 border border-border bg-background/50 hover:border-primary/30 transition-colors duration-300"
              >
                <span className="text-caption text-primary block mb-2">
                  {award.year}
                </span>
                <h3 className="text-lg font-light">{award.title}</h3>
              </motion.div>
            ))}
          </motion.div>

          {/* Link to press page */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-12 text-center"
          >
            <Link
              to="/prensa"
              className="btn-ghost inline-flex items-center gap-2 text-foreground/70 hover:text-foreground"
            >
              Ver todas las publicaciones
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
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
              Quieres conocernos?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-background/70 mb-10 font-light"
            >
              Visitanos en nuestro estudio en Buenos Aires. Nos encantaria
              mostrarte nuestro espacio de trabajo y conversar sobre tu
              proyecto.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center px-10 py-4 bg-background text-foreground text-sm font-medium tracking-wide transition-all duration-300 hover:bg-background/90"
              >
                Agendar visita al estudio
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Studio;
