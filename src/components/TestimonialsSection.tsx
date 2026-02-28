import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Al Mansoori",
    role: "HSE Director, Al Jaber Group",
    quote:
      "QudraxGlobal helped us achieve full ADNOC approval within tight deadlines. Their knowledge of UAE regulations is unmatched and their team is exceptionally professional.",
  },
  {
    name: "Fatima Al Hashimi",
    role: "Operations Manager, ENEC",
    quote:
      "The OSHAD compliance training was comprehensive and practical. Our team walked away with actionable knowledge that we applied on-site immediately.",
  },
  {
    name: "Rajesh Sharma",
    role: "Project Director, Petrofac UAE",
    quote:
      "We've been working with QudraxGlobal for over five years. Their NEBOSH programs and HSE audit services have been instrumental in maintaining our safety record.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-28 bg-section-alt">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-semibold uppercase tracking-[0.15em] text-blue mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5">
            Trusted by Leading UAE Organizations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-xl bg-card border border-border shadow-navy"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-blue text-blue" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
