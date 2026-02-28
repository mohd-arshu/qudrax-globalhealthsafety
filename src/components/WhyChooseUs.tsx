import { CheckCircle2, Award, Users, Globe } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "ADNOC & OSHAD Approved",
    description: "Fully approved by ADNOC and aligned with the OSHAD System Framework for Abu Dhabi operations.",
  },
  {
    icon: Users,
    title: "UAE-Based Expert Instructors",
    description: "Learn from certified professionals with extensive experience across the UAE's oil & gas and construction sectors.",
  },
  {
    icon: Globe,
    title: "Pan-UAE Coverage",
    description: "Delivering training and compliance solutions across Abu Dhabi, Dubai, Sharjah, and all seven emirates.",
  },
  {
    icon: CheckCircle2,
    title: "Industry-Specific Programs",
    description: "Customized training designed for oil & gas, construction, manufacturing, and facility management sectors.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-28 bg-section-alt">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.15em] text-blue mb-4 block">
              Why Qudrax Global
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
              Delivering World-Class HSE Solutions Across Global Markets
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base">
              With over 15 years of experience serving the UAE market, QudraxGlobal
              has helped hundreds of organizations achieve ADNOC approvals, OSHAD
              compliance, and international safety certifications. We understand
              the unique regulatory landscape of the region and deliver solutions
              that drive results.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-navy-light transition-colors"
            >
              Learn More About Us
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-xl bg-background border border-border hover:border-blue/20 transition-all duration-300 shadow-sm hover:shadow-md hover-lift"
              >
                <div className="w-10 h-10 rounded-lg bg-blue/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-blue" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
