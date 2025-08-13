import { Button } from "@/components/ui/button";
import logo from "@/assets/freaky chimp 10.png";
import { useNavigate } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center animate-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold gradient-text">FreakyChimp</h1> */}
          <img src={logo} alt="Logo" className="w-40 h-16" />
        </div>

        <nav className="hidden md:flex  items-center space-x-8">
          <a
            href="#services"
            className="text-foreground hover:text-primary transition-colors"
          >
            Services
          </a>
          <a
            href="#about"
            className="text-foreground hover:text-primary transition-colors"
          >
            About
          </a>
          <a
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors"
          >
            Contact
          </a>
        </nav>

        <Button
          variant="hero"
          size="sm"
          onClick={() =>
            window.open("/contact", "_blank", "noopener,noreferrer")
          }
        >
          Get Started
        </Button>
      </div>
    </header>
  );
};

export default Header;
