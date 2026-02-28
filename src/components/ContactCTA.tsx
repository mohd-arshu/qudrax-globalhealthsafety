import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const ContactCTA = () => {
  return (
    <section id="contact" className="py-28 bg-navy-gradient relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue/5" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue/5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground/70 mb-4 block">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6 leading-tight">
              Ready to Achieve HSE Compliance in the UAE?
            </h2>
            <p className="text-primary-foreground/60 leading-relaxed mb-10 text-base">
              Speak with our UAE-based consultants for a free assessment.
              We'll guide you through ADNOC approvals, OSHAD compliance,
              and the certifications your business needs to operate confidently.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/50 uppercase tracking-wider">Email</p>
                  <p className="text-sm text-primary-foreground font-medium">info@qudraxglobal.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/50 uppercase tracking-wider">Phone</p>
                  <p className="text-sm text-primary-foreground font-medium">+971 2 123 4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/50 uppercase tracking-wider">Office</p>
                  <p className="text-sm text-primary-foreground font-medium">Abu Dhabi, United Arab Emirates</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card/10 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-primary-foreground mb-6 font-display">
              Request a Free Consultation
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:border-blue transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:border-blue transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Company Name"
                className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:border-blue transition-colors"
              />
              <select
                className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/10 text-primary-foreground/60 text-sm focus:outline-none focus:border-blue transition-colors"
              >
                <option value="">Select Service Required</option>
                <option value="adnoc">ADNOC Approvals</option>
                <option value="oshad">OSHAD Compliance</option>
                <option value="audit">HSE Audits</option>
                <option value="training">Safety Training</option>
                <option value="civil-defense">Civil Defense Compliance</option>
                <option value="cert">International Certifications</option>
                <option value="other">Other</option>
              </select>
              <textarea
                rows={4}
                placeholder="Tell us about your requirements..."
                className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:border-blue transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-white text-primary font-bold text-sm hover:bg-white/90 transition-all shadow-lg"
              >
                Submit Request
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
