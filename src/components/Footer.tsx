import logo from "@/assets/qudrax-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <div>
                <span className="text-lg font-bold text-primary-foreground font-display">
                  QudraxGlobal
                </span>
                <span className="block text-[8px] uppercase tracking-[0.1em] text-primary-foreground/60 leading-none mt-1">
                  Empowering Safety
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              Your trusted HSE partner in the UAE — delivering ADNOC approvals, OSHAD compliance, and world-class safety training.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2">
              {["ADNOC Approvals", "OSHAD Compliance", "HSE Audits", "Civil Defense", "Safety Training"].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-primary-foreground/50 text-sm hover:text-primary-foreground transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2">
              {["About Us", "Our Team", "Careers", "News", "Contact"].map((s) => (
                <li key={s}>
                  <a href="#" className="text-primary-foreground/50 text-sm hover:text-primary-foreground transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-4 uppercase tracking-wider">
              Certifications
            </h4>
            <ul className="space-y-2">
              {["ADNOC", "OSHAD", "NEBOSH", "IOSH", "ISO 45001"].map((s) => (
                <li key={s}>
                  <a href="#certifications" className="text-primary-foreground/50 text-sm hover:text-primary-foreground transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} QudraxGlobal. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((s) => (
              <a key={s} href="#" className="text-primary-foreground/40 text-xs hover:text-primary-foreground transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
