import { useState, useMemo, useCallback, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import {
  projects,
  categories,
  type Category,
  type ProjectStatus,
  type Project
} from "@/data/projects";
import { cn } from "@/lib/utils";

// Filter types
type CategoryFilter = Category | 'all';
type StatusFilter = ProjectStatus | 'all';

// Get unique years from projects for year range filter
const years = [...new Set(projects.map(p => p.year))].sort((a, b) => b - a);
const minYear = Math.min(...years);
const maxYear = Math.max(...years);

// Category labels for UI
const categoryLabels: Record<CategoryFilter, string> = {
  all: 'Todos',
  residential: 'Residencial',
  commercial: 'Comercial',
  hospitality: 'Hospitality',
  urban: 'Urbano',
  interior: 'Interior',
};

// Status labels for UI
const statusLabels: Record<StatusFilter, string> = {
  all: 'Todos',
  built: 'Construido',
  'in-progress': 'En proceso',
};

// Filter projects based on criteria
function filterProjects(
  projectList: Project[],
  category: CategoryFilter,
  status: StatusFilter,
  yearFrom: number,
  yearTo: number
): Project[] {
  return projectList.filter(project => {
    const categoryMatch = category === 'all' || project.category === category;
    const statusMatch = status === 'all' || project.status === status;
    const yearMatch = project.year >= yearFrom && project.year <= yearTo;
    return categoryMatch && statusMatch && yearMatch;
  });
}

// Project Card Component
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      layout
    >
      <Link
        to={`/proyectos/${project.slug}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image container with 4:3 aspect ratio */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {/* Loading skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}

          {/* Project image */}
          <img
            src={project.images[0]}
            alt={project.title}
            className={cn(
              "w-full h-full object-cover transition-transform duration-700 ease-out",
              isHovered && "scale-105"
            )}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Hover overlay with project info */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-foreground/60 flex flex-col justify-end p-6"
          >
            <div className="text-background">
              <p className="text-caption text-background/80 mb-2">
                {categoryLabels[project.category]}
              </p>
              <h3 className="heading-subsection text-background mb-1">
                {project.title}
              </h3>
              <p className="text-body text-background/80 line-clamp-2">
                {project.description.slice(0, 100)}...
              </p>
            </div>
          </motion.div>

          {/* Status badge for in-progress projects */}
          {project.status === 'in-progress' && (
            <div className="absolute top-4 left-4">
              <span className="text-caption bg-accent text-accent-foreground px-3 py-1">
                En proceso
              </span>
            </div>
          )}
        </div>

        {/* Project info below image */}
        <div className="pt-4 space-y-1">
          <h3 className="font-serif text-xl font-light tracking-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 text-caption text-muted-foreground">
            <span>{project.location}</span>
            <span className="text-border">|</span>
            <span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

// Filter Button Component
function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "text-caption px-4 py-2 transition-all duration-300 border",
        active
          ? "bg-foreground text-background border-foreground"
          : "bg-transparent text-foreground/70 border-transparent hover:text-foreground hover:border-foreground/20"
      )}
    >
      {children}
    </button>
  );
}

// Main Projects Page Component
export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize state from URL params
  const [category, setCategory] = useState<CategoryFilter>(
    () => (searchParams.get('category') as CategoryFilter) || 'all'
  );
  const [status, setStatus] = useState<StatusFilter>(
    () => (searchParams.get('status') as StatusFilter) || 'all'
  );
  const [yearFrom, setYearFrom] = useState<number>(
    () => parseInt(searchParams.get('yearFrom') || String(minYear))
  );
  const [yearTo, setYearTo] = useState<number>(
    () => parseInt(searchParams.get('yearTo') || String(maxYear))
  );

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (status !== 'all') params.set('status', status);
    if (yearFrom !== minYear) params.set('yearFrom', String(yearFrom));
    if (yearTo !== maxYear) params.set('yearTo', String(yearTo));
    setSearchParams(params, { replace: true });
  }, [category, status, yearFrom, yearTo, setSearchParams]);

  // Memoized filtered projects
  const filteredProjects = useMemo(
    () => filterProjects(projects, category, status, yearFrom, yearTo),
    [category, status, yearFrom, yearTo]
  );

  // Filter handlers
  const handleCategoryChange = useCallback((newCategory: CategoryFilter) => {
    setCategory(newCategory);
  }, []);

  const handleStatusChange = useCallback((newStatus: StatusFilter) => {
    setStatus(newStatus);
  }, []);

  const handleYearFromChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = parseInt(e.target.value);
    setYearFrom(value);
    if (value > yearTo) {
      setYearTo(value);
    }
  }, [yearTo]);

  const handleYearToChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = parseInt(e.target.value);
    setYearTo(value);
    if (value < yearFrom) {
      setYearFrom(value);
    }
  }, [yearFrom]);

  const clearFilters = useCallback(() => {
    setCategory('all');
    setStatus('all');
    setYearFrom(minYear);
    setYearTo(maxYear);
  }, []);

  const hasActiveFilters = category !== 'all' || status !== 'all' || yearFrom !== minYear || yearTo !== maxYear;

  return (
    <Layout>
      <div className="container-wide section-padding">
        {/* Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-caption text-muted-foreground mb-4">Archivo</p>
          <h1 className="heading-display">Proyectos</h1>
        </motion.header>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 space-y-6"
        >
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            <FilterButton
              active={category === 'all'}
              onClick={() => handleCategoryChange('all')}
            >
              Todos
            </FilterButton>
            {categories.map((cat) => (
              <FilterButton
                key={cat.value}
                active={category === cat.value}
                onClick={() => handleCategoryChange(cat.value)}
              >
                {cat.value === 'hospitality' ? 'Hospitality' : cat.label}
              </FilterButton>
            ))}
          </div>

          {/* Additional filters row */}
          <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-border">
            {/* Year range */}
            <div className="flex items-center gap-3">
              <label className="text-caption text-muted-foreground">Ano</label>
              <select
                value={yearFrom}
                onChange={handleYearFromChange}
                className="text-sm bg-transparent border border-border px-3 py-1.5 focus:outline-none focus:border-primary"
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <span className="text-muted-foreground">-</span>
              <select
                value={yearTo}
                onChange={handleYearToChange}
                className="text-sm bg-transparent border border-border px-3 py-1.5 focus:outline-none focus:border-primary"
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Status filter */}
            <div className="flex items-center gap-3">
              <label className="text-caption text-muted-foreground">Estado</label>
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value as StatusFilter)}
                className="text-sm bg-transparent border border-border px-3 py-1.5 focus:outline-none focus:border-primary"
              >
                <option value="all">Todos</option>
                <option value="built">Construido</option>
                <option value="in-progress">En proceso</option>
              </select>
            </div>

            {/* Clear filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-caption text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                Limpiar filtros
              </button>
            )}

            {/* Results count */}
            <div className="ml-auto">
              <span className="text-caption text-muted-foreground">
                {filteredProjects.length} proyecto{filteredProjects.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-body text-muted-foreground mb-4">
              No se encontraron proyectos con los filtros seleccionados.
            </p>
            <button
              onClick={clearFilters}
              className="btn-secondary"
            >
              Ver todos los proyectos
            </button>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
