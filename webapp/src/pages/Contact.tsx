import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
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
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// Form state interface
interface ContactFormData {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  tipoProyecto: string;
  ubicacion: string;
  presupuesto: string;
  mensaje: string;
}

const initialFormData: ContactFormData = {
  nombre: "",
  email: "",
  telefono: "",
  empresa: "",
  tipoProyecto: "",
  ubicacion: "",
  presupuesto: "",
  mensaje: "",
};

// Project types
const projectTypes = [
  { value: "residencial", label: "Residencial" },
  { value: "comercial", label: "Comercial" },
  { value: "hospitality", label: "Hospitality" },
  { value: "interior", label: "Interior" },
  { value: "otro", label: "Otro" },
];

// Budget ranges
const budgetRanges = [
  { value: "less-100k", label: "< $100k" },
  { value: "100k-500k", label: "$100k - $500k" },
  { value: "500k-1m", label: "$500k - $1M" },
  { value: "more-1m", label: "> $1M" },
  { value: "por-definir", label: "Por definir" },
];

// Contact info data
const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "estudio@studioarquitectura.com",
    href: "mailto:estudio@studioarquitectura.com",
  },
  {
    icon: Phone,
    label: "Telefono",
    value: "+54 11 4XXX-XXXX",
    href: "tel:+5411XXXXXXXX",
  },
  {
    icon: MapPin,
    label: "Direccion",
    value: "Palermo, Buenos Aires, Argentina",
    href: null,
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lunes a Viernes, 9:00 - 18:00",
    href: null,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email invalido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    field: keyof ContactFormData,
    value: string
  ): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Por favor, completa los campos requeridos");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Log data for now
    console.log("Form submitted:", formData);

    toast.success("Consulta enviada correctamente", {
      description: "Te responderemos en 24-48 horas.",
    });

    // Reset form
    setFormData(initialFormData);
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Header Section */}
      <section className="section-padding bg-secondary pt-32 md:pt-40">
        <div className="container-wide">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.h1 variants={fadeInUp} className="heading-large mb-4">
              Contacto
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-muted-foreground font-light"
            >
              Hablemos de tu proyecto
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main Content - Two Column Layout */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Column - Contact Form */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.form
                variants={fadeInUp}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Nombre */}
                <div className="space-y-2">
                  <Label htmlFor="nombre">
                    Nombre <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nombre"
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange("nombre", e.target.value)}
                    placeholder="Tu nombre completo"
                    className={errors.nombre ? "border-destructive" : ""}
                  />
                  {errors.nombre ? (
                    <p className="text-sm text-destructive">{errors.nombre}</p>
                  ) : null}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="tu@email.com"
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email ? (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  ) : null}
                </div>

                {/* Telefono */}
                <div className="space-y-2">
                  <Label htmlFor="telefono">Telefono</Label>
                  <Input
                    id="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => handleInputChange("telefono", e.target.value)}
                    placeholder="+54 11 XXXX-XXXX"
                  />
                </div>

                {/* Empresa */}
                <div className="space-y-2">
                  <Label htmlFor="empresa">Empresa</Label>
                  <Input
                    id="empresa"
                    type="text"
                    value={formData.empresa}
                    onChange={(e) => handleInputChange("empresa", e.target.value)}
                    placeholder="Nombre de tu empresa (opcional)"
                  />
                </div>

                {/* Tipo de Proyecto */}
                <div className="space-y-2">
                  <Label>Tipo de proyecto</Label>
                  <Select
                    value={formData.tipoProyecto}
                    onValueChange={(value) =>
                      handleInputChange("tipoProyecto", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona el tipo de proyecto" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Ubicacion del Proyecto */}
                <div className="space-y-2">
                  <Label htmlFor="ubicacion">Ubicacion del proyecto</Label>
                  <Input
                    id="ubicacion"
                    type="text"
                    value={formData.ubicacion}
                    onChange={(e) => handleInputChange("ubicacion", e.target.value)}
                    placeholder="Ciudad, Barrio o direccion aproximada"
                  />
                </div>

                {/* Presupuesto Estimado */}
                <div className="space-y-2">
                  <Label>Presupuesto estimado</Label>
                  <Select
                    value={formData.presupuesto}
                    onValueChange={(value) =>
                      handleInputChange("presupuesto", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un rango" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgetRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Mensaje */}
                <div className="space-y-2">
                  <Label htmlFor="mensaje">Mensaje</Label>
                  <Textarea
                    id="mensaje"
                    value={formData.mensaje}
                    onChange={(e) => handleInputChange("mensaje", e.target.value)}
                    placeholder="Cuentanos sobre tu proyecto, tus ideas, expectativas..."
                    rows={5}
                    className="resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Consulta"}
                </Button>

                {/* Trust Text */}
                <p className="text-sm text-muted-foreground text-center">
                  Respondemos en 24-48 hs. Primera conversacion sin compromiso.
                </p>
              </motion.form>
            </motion.div>

            {/* Right Column - Contact Info */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              {/* Contact Details */}
              <motion.div variants={fadeInUp} className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                variants={fadeInUp}
                className="aspect-[4/3] bg-secondary rounded-lg overflow-hidden relative"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">Palermo, Buenos Aires</p>
                    <p className="text-sm text-muted-foreground/70">
                      Mapa interactivo proximamente
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div variants={fadeInUp}>
                <p className="text-sm text-muted-foreground mb-4">Siguenos</p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
