import { Award } from "lucide-react";

const certs = [
  { name: "ADNOC", full: "Abu Dhabi National Oil Company Approved" },
  { name: "OSHAD", full: "Abu Dhabi Occupational Safety & Health System Framework" },
  { name: "NEBOSH", full: "National Examination Board in Occupational Safety and Health" },
  { name: "IOSH", full: "Institution of Occupational Safety and Health" },
  { name: "ISO 45001", full: "Occupational Health & Safety Management Systems" },
  { name: "Civil Defense", full: "UAE Civil Defense Fire & Life Safety Compliance" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-semibold uppercase tracking-[0.15em] text-blue mb-4 block">
            Accreditations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5">
            Recognized Across the UAE & Beyond
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base">
            We hold approvals and accreditations from the UAE's leading regulatory 
            bodies and internationally recognized safety organizations.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {certs.map((cert) => (
            <div
              key={cert.name}
              className="group flex flex-col items-center p-6 rounded-xl bg-card border border-border hover:border-blue/40 transition-all duration-300 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-blue/10 transition-colors">
                <Award className="w-6 h-6 text-primary group-hover:text-blue transition-colors" />
              </div>
              <h3 className="font-bold text-foreground text-sm mb-1">{cert.name}</h3>
              <p className="text-muted-foreground text-[10px] leading-tight">{cert.full}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
