import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/50" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-4 animate-fade-up">
            Modernized Governance Infrastructure
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Governance built
            <br />
            for the people,
            <br />
            <span className="text-gold">by the people.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
            For decades, Nigeria's governance framework remained inherited and unchanged. Tarie bridges the gap between citizens and government — giving every voice a direct path to the leaders who serve them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#waitlist" className="inline-flex items-center justify-center rounded-lg bg-gold px-8 py-3.5 text-base font-bold text-accent-foreground hover:opacity-90 transition-opacity">
              Join the Waitlist — It's Free
            </a>
            <a href="#about" className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 py-3.5 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
