import heroBg from "@/assets/training-bg.png";
import { Shield, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-5xl space-y-8">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-[1.2] animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Empowering Workplaces Through
            <br />
            <span className="text-gradient-blue italic">World-Class Safety Training</span>
          </h1>

          <p
            className="text-lg text-black/80 font-semibold max-w-2xl animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            "Safety doesn't happen by accident. Equip your team with the knowledge and skills to foster a secure, compliant, and thriving work environment."
          </p>


          <div
            className="flex flex-col sm:flex-row gap-4 pt-2 animate-fade-up"
            style={{ animationDelay: "0.7s" }}
          >
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-white text-primary font-bold text-base hover:bg-white/90 transition-all shadow-lg"
            >
              Explore Our Services
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md border-2 border-black/30 text-black font-semibold text-base hover:border-blue hover:text-blue transition-all"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
