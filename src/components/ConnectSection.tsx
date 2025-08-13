import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles } from "lucide-react";

const ConnectSection = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white flex items-center justify-center gap-3">
          Let's Connect Instantly! <Sparkles className="w-8 h-8" />
        </h2>

        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
          Ready to create magical events? Chat with us on WhatsApp for immediate
          assistance and personalized planning.
        </p>

        <a
          href="https://wa.me/9983034111"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="glass"
            size="lg"
            className="text-lg px-8 py-6 hover:scale-105 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            Chat with us on WhatsApp
          </Button>
        </a>
      </div>
    </section>
  );
};

export default ConnectSection;
