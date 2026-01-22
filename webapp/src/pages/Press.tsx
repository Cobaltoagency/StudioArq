import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Award, BookOpen, ExternalLink } from "lucide-react";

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
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Awards data
const awards = [
  {
    year: "2024",
    name: "Premio Nacional de Arquitectura",
    project: "Torre Mirador",
    organization: "Sociedad de Arquitectos",
  },
  {
    year: "2023",
    name: "Bienal de Arquitectura - Mencion de Honor",
    project: "Casa Horizon",
    organization: "Bienal Internacional",
  },
  {
    year: "2023",
    name: "Best Residential Design",
    project: "Residencia Bosque",
    organization: "Architizer A+ Awards",
  },
  {
    year: "2022",
    name: "Sustainability Award",
    project: "Edificio Verde",
    organization: "Green Building Council",
  },
  {
    year: "2021",
    name: "Premio Diseno Interior",
    project: "Loft Palermo",
    organization: "Revista Habitat",
  },
  {
    year: "2020",
    name: "Emerging Practice Award",
    project: "Portfolio General",
    organization: "Architectural Review",
  },
];

// Publications data
const publications = [
  {
    publication: "AD Magazine",
    date: "Marzo 2024",
    title: "Los nuevos referentes de la arquitectura latinoamericana",
    link: "#",
  },
  {
    publication: "Dezeen",
    date: "Enero 2024",
    title: "Torre Mirador redefines urban living in South America",
    link: "#",
  },
  {
    publication: "Architectural Digest",
    date: "Noviembre 2023",
    title: "Casa Horizon: Where nature meets modern design",
    link: "#",
  },
  {
    publication: "Wallpaper*",
    date: "Septiembre 2023",
    title: "Studio Arquitectura's minimalist approach to residential design",
    link: "#",
  },
  {
    publication: "ArchDaily",
    date: "Julio 2023",
    title: "Residencia Bosque: Un dialogo entre arquitectura y naturaleza",
    link: "#",
  },
  {
    publication: "Domus",
    date: "Mayo 2023",
    title: "New voices in Latin American architecture",
    link: "#",
  },
  {
    publication: "El Pais - Design",
    date: "Marzo 2023",
    title: "El estudio que esta transformando la arquitectura uruguaya",
    link: "#",
  },
  {
    publication: "Frame Magazine",
    date: "Enero 2023",
    title: "Interior spaces that breathe: A conversation with Studio Arquitectura",
    link: "#",
  },
];

// Get unique years for filter
const allYears = Array.from(
  new Set([
    ...awards.map((a) => a.year),
    ...publications.map((p) => p.date.split(" ")[1]),
  ])
).sort((a, b) => parseInt(b) - parseInt(a));

const Press = () => {
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  const filteredAwards = selectedYear
    ? awards.filter((a) => a.year === selectedYear)
    : awards;

  const filteredPublications = selectedYear
    ? publications.filter((p) => p.date.includes(selectedYear))
    : publications;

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
              Reconocimientos
            </motion.span>
            <motion.h1 variants={fadeInUp} className="heading-display mb-6">
              Prensa & Premios
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed"
            >
              Nuestro trabajo ha sido reconocido por instituciones y
              publicaciones especializadas a nivel nacional e internacional.
            </motion.p>
          </motion.div>

          {/* Year Filter */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mt-12 flex flex-wrap gap-3"
          >
            <button
              onClick={() => setSelectedYear(null)}
              className={`px-4 py-2 text-sm transition-colors ${
                selectedYear === null
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              Todos
            </button>
            {allYears.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 text-sm transition-colors ${
                  selectedYear === year
                    ? "bg-foreground text-background"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {year}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AWARDS SECTION */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeIn}
              className="flex items-center gap-3 mb-8"
            >
              <Award className="w-6 h-6 text-primary" />
              <h2 className="heading-section">Premios</h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredAwards.map((award, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group p-6 bg-background border border-border hover:border-primary/30 transition-all duration-300"
                >
                  <span className="text-caption text-primary block mb-3">
                    {award.year}
                  </span>
                  <h3 className="text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                    {award.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {award.project}
                  </p>
                  <span className="text-xs text-muted-foreground/70">
                    {award.organization}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {filteredAwards.length === 0 && (
              <motion.p
                variants={fadeIn}
                className="text-center text-muted-foreground py-12"
              >
                No hay premios para el ano seleccionado.
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* PUBLICATIONS SECTION */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeIn}
              className="flex items-center gap-3 mb-8"
            >
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="heading-section">Publicaciones</h2>
            </motion.div>

            <motion.div variants={staggerContainer} className="space-y-4">
              {filteredPublications.map((pub, index) => (
                <motion.a
                  key={index}
                  href={pub.link}
                  variants={fadeInUp}
                  className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-secondary hover:bg-secondary/70 border border-transparent hover:border-primary/20 transition-all duration-300"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
                      <span className="font-medium text-foreground">
                        {pub.publication}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {pub.date}
                      </span>
                    </div>
                    <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                      "{pub.title}"
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <span className="inline-flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Leer articulo
                      <ExternalLink className="w-4 h-4" />
                    </span>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {filteredPublications.length === 0 && (
              <motion.p
                variants={fadeIn}
                className="text-center text-muted-foreground py-12"
              >
                No hay publicaciones para el ano seleccionado.
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* PRESS CONTACT SECTION */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="heading-large mb-6">
              Contacto de Prensa
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground mb-8 font-light"
            >
              Para solicitudes de prensa, entrevistas o material de alta
              resolucion, contactanos directamente.
            </motion.p>
            <motion.a
              variants={fadeInUp}
              href="mailto:prensa@studioarquitectura.com"
              className="inline-flex items-center justify-center px-8 py-3 bg-foreground text-background text-sm font-medium tracking-wide transition-all duration-300 hover:bg-foreground/90"
            >
              prensa@studioarquitectura.com
            </motion.a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Press;
