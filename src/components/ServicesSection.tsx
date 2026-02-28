import {
  Shield,
  GraduationCap,
  ClipboardCheck,
  HardHat,
  Flame,
  FileCheck,
} from "lucide-react";
import adnocLogo from "@/assets/adnoc.png";
import oshadLogo from "@/assets/oshad.png";

const services = [
  {
    icon: adnocLogo,
    isImage: true,
    scaleClass: "scale-125 group-hover:scale-150",
    title: "ADNOC Training & Approvals",
    description:
      "End-to-end support to obtain and maintain ADNOC HSE approvals, operator permits, and contractor pre-qualifications across Abu Dhabi.",
  },
  {
    icon: oshadLogo,
    isImage: true,
    scaleClass: "scale-75 group-hover:scale-95",
    title: "OSHAD Compliance Training",
    description:
      "Accredited programs aligned with the Abu Dhabi OSHAD SF framework, ensuring your workforce meets all regulatory requirements.",
  },
  {
    icon: ClipboardCheck,
    title: "HSE Audits & Inspections",
    description:
      "Comprehensive health, safety, and environmental audits tailored to UAE federal and emirate-level regulatory standards.",
  },
  {
    icon: HardHat,
    title: "Construction & Oil & Gas Safety",
    description:
      "Specialized safety solutions for high-risk sectors including oil & gas, construction, and industrial operations across the UAE.",
  },
  {
    icon: Flame,
    title: "UAE Civil Defense Compliance",
    description:
      "Fire safety assessments, evacuation planning, and Civil Defense approval support for commercial and industrial facilities.",
  },
  {
    icon: FileCheck,
    title: "International Certifications",
    description:
      "NEBOSH, IOSH, ISO 45001, and OSHA certification courses delivered by industry-accredited instructors in the UAE.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-semibold uppercase tracking-[0.15em] text-blue mb-4 block">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5">
            Our Core Services
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base">
            From ADNOC approvals to OSHAD compliance, we provide end-to-end
            health and safety solutions tailored for the UAE market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group p-8 rounded-xl bg-card border border-border hover:border-blue/40 transition-all duration-300 shadow-navy hover:shadow-lg hover-lift"
            >
              <div className={`w-20 h-20 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 ${service.isImage ? 'bg-transparent' : 'bg-primary/5 group-hover:bg-blue/10'} overflow-hidden`}>
                {service.isImage ? (
                  <img src={service.icon as string} alt={service.title} className={`w-full h-full object-contain transform transition-transform duration-300 ${service.scaleClass}`} />
                ) : (
                  <service.icon className="w-8 h-8 text-blue transition-colors" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 font-display">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
