import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getProjectBySlug,
  getProjectsByCategory,
  categories,
  type Project,
} from "@/data/projects";

// Animation variants for image reveals
const imageRevealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

// Helper function to get category label in Spanish
function getCategoryLabel(category: string): string {
  const found = categories.find((c) => c.value === category);
  return found ? found.label : category;
}

// Hero Section Component
function HeroSection({ project }: { project: Project }) {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={imageRevealVariants}
      className="relative w-full"
    >
      <div className="aspect-[16/9] w-full overflow-hidden">
        <img
          src={project.images[0]}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>
      {/* Gradient overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </motion.section>
  );
}

// Project Header Component
function ProjectHeader({ project }: { project: Project }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="px-6 lg:px-12 -mt-16 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <Badge variant="secondary" className="mb-4">
          {getCategoryLabel(project.category)}
        </Badge>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
          {project.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {project.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {project.year}
          </span>
        </div>
      </div>
    </motion.header>
  );
}

// Intro Section with Specs Sidebar
function IntroSection({ project }: { project: Project }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="px-6 lg:px-12 py-16 lg:py-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Description */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-4">
            Descripcion
          </h2>
          <p className="text-lg lg:text-xl leading-relaxed text-foreground/90">
            {project.description}
          </p>
        </div>

        {/* Technical Specs Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-muted/30 border-0">
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
                  Area
                </h3>
                <p className="text-lg font-semibold">
                  {project.area.toLocaleString()} m2
                </p>
              </div>
              {project.client ? (
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
                    Cliente
                  </h3>
                  <p className="text-lg font-semibold">{project.client}</p>
                </div>
              ) : null}
              <div>
                <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
                  Estado
                </h3>
                <p className="text-lg font-semibold">
                  {project.status === "built" ? "Construido" : "En progreso"}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
                  Ano
                </h3>
                <p className="text-lg font-semibold">{project.year}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.section>
  );
}

// Challenge and Solution Block
function ChallengeSolutionSection({ project }: { project: Project }) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="px-6 lg:px-12 py-16 lg:py-24 bg-muted/20"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* El Reto */}
        <motion.div variants={imageRevealVariants}>
          <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-4">
            El Reto
          </h2>
          <p className="text-lg leading-relaxed text-foreground/90">
            {project.challenge}
          </p>
        </motion.div>

        {/* La Solucion */}
        <motion.div variants={imageRevealVariants}>
          <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-4">
            La Solucion
          </h2>
          <p className="text-lg leading-relaxed text-foreground/90">
            {project.solution}
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}

// Image Gallery Section
function ImageGallery({ images }: { images: string[] }) {
  // Skip the first image since it's used in the hero
  const galleryImages = images.slice(1);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
      className="px-6 lg:px-12 py-16 lg:py-24"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {galleryImages.map((image, index) => {
          // Alternate between full-width and 2-column layouts
          const isFullWidth = index % 3 === 0;

          if (isFullWidth) {
            return (
              <motion.div
                key={image}
                variants={imageRevealVariants}
                className="overflow-hidden rounded-lg"
              >
                <img
                  src={image}
                  alt={`Project image ${index + 2}`}
                  className="w-full h-auto object-cover aspect-[16/9]"
                />
              </motion.div>
            );
          }

          // Check if there's a next image for 2-column layout
          const nextImage = galleryImages[index + 1];
          const prevIndex = index - 1;
          const prevIsFullWidth = prevIndex >= 0 && prevIndex % 3 === 0;

          // Only render if previous was full-width (meaning this starts a 2-col row)
          // or if this is the second item in a pair
          if (!prevIsFullWidth && index % 3 !== 1) {
            return null; // Skip, will be rendered with its pair
          }

          if (index % 3 === 1) {
            return (
              <div
                key={image}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <motion.div
                  variants={imageRevealVariants}
                  className="overflow-hidden rounded-lg"
                >
                  <img
                    src={image}
                    alt={`Project image ${index + 2}`}
                    className="w-full h-auto object-cover aspect-[4/3]"
                  />
                </motion.div>
                {nextImage ? (
                  <motion.div
                    variants={imageRevealVariants}
                    className="overflow-hidden rounded-lg"
                  >
                    <img
                      src={nextImage}
                      alt={`Project image ${index + 3}`}
                      className="w-full h-auto object-cover aspect-[4/3]"
                    />
                  </motion.div>
                ) : null}
              </div>
            );
          }

          return null;
        })}
      </div>
    </motion.section>
  );
}

// Related Projects Section
function RelatedProjects({
  currentProject,
}: {
  currentProject: Project;
}) {
  const relatedProjects = getProjectsByCategory(currentProject.category)
    .filter((p) => p.id !== currentProject.id)
    .slice(0, 3);

  if (relatedProjects.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="px-6 lg:px-12 py-16 lg:py-24 bg-muted/10"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Proyectos relacionados
        </h2>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {relatedProjects.map((project) => (
            <Link
              key={project.id}
              to={`/proyectos/${project.slug}`}
              className="flex-shrink-0 w-[280px] lg:w-auto group"
            >
              <Card className="overflow-hidden border-0 bg-card/50 hover:bg-card transition-colors">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-4">
                  <Badge variant="outline" className="mb-2 text-xs">
                    {getCategoryLabel(project.category)}
                  </Badge>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.location} - {project.year}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

// CTA Section
function CTASection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="px-6 lg:px-12 py-20 lg:py-32 bg-primary text-primary-foreground"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Tienes un proyecto similar?
        </h2>
        <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
          Nos encantaria escuchar sobre tu vision y explorar como podemos ayudarte a materializarla.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="secondary"
            className="font-medium"
            asChild
          >
            <Link to="/contacto">Agendar reunion</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="font-medium bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            asChild
          >
            <Link to="/proyectos">Ver mas proyectos</Link>
          </Button>
        </div>
      </div>
    </motion.section>
  );
}

// Back Navigation
function BackButton() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-24 left-6 z-50"
    >
      <Button variant="outline" size="sm" asChild className="bg-background/80 backdrop-blur-sm">
        <Link to="/proyectos">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Link>
      </Button>
    </motion.div>
  );
}

// Main ProjectDetail Component
export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  // Handle 404 case
  if (!project) {
    return <Navigate to="/404" replace />;
  }

  return (
    <Layout>
      <BackButton />
      <HeroSection project={project} />
      <ProjectHeader project={project} />
      <IntroSection project={project} />
      <ChallengeSolutionSection project={project} />
      <ImageGallery images={project.images} />
      <RelatedProjects currentProject={project} />
      <CTASection />
    </Layout>
  );
}
