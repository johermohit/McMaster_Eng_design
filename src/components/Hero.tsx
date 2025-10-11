// Professional engineering/academic hero image from Picsum Photos
const heroImage = "https://picsum.photos/id/180/1920/1080"; // Modern engineering/architecture theme
import { ArrowDown } from "lucide-react";

const Hero = () => {
  const scrollToContent = () => {
    const element = document.getElementById("who");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          filter: "brightness(0.4)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
          Engineering Empathy
        </h1>
        <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto drop-shadow-lg font-light">
          Reimagining Empathetic, Student-Partnered Learning in Engineering Design
        </p>
        <p className="text-lg text-white/90 max-w-4xl mx-auto mb-12 drop-shadow-md leading-relaxed">
          Engineering education is evolving to embrace human-centered, equity-driven approaches 
          that prepare students to address complex societal challenges. At McMaster University, 
          faculty and students are pioneering innovative teaching and learning models that 
          integrate design thinking, empathy, and inclusivity into engineering.
        </p>
        <button
          onClick={scrollToContent}
          className="btn-primary-enhanced group inline-flex items-center gap-2 animate-bounce hover:animate-none"
          aria-label="Scroll to content"
        >
          <span className="text-lg">Explore our work</span>
          <ArrowDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
