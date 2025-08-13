import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center hero-gradient relative overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 animate-float">
          <Star className="w-6 h-6 text-white/30" />
        </div>
        <div className="absolute top-32 right-20 animate-float" style={{ animationDelay: '1s' }}>
          <Sparkles className="w-8 h-8 text-white/40" />
        </div>
        <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: '2s' }}>
          <Star className="w-4 h-4 text-white/25" />
        </div>
      </div>
      
      <div className="container mx-auto px-4 text-center text-white relative z-10">
        <div className="inline-flex items-center px-4 py-2 rounded-full glass-card mb-8 animate-scale-in">
          <Sparkles className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Making celebrations smarter, faster, and way more fun</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
          FreakyChimp
        </h1>
        
        <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Reimagining the future of Events with smart technology - from Corporate events to curated 
          personal experiences. Building an event tech platform for joyful, stress-free celebrations.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="hero" size="lg" className="text-lg px-8 py-6">
            Start Planning
          </Button>
          <Button variant="glass" size="lg" className="text-lg px-8 py-6">
            View Services
          </Button>
        </div>
        
        <div className="mt-16 animate-bounce">
          <ArrowDown className="w-6 h-6 mx-auto text-white/70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;