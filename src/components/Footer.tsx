import { Sparkles, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/freaky chimp 10.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary/10 to-primary-glow/10 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} alt="Logo" className="w-40 h-16" />
              {/* <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold gradient-text">FreakyChimp</h3> */}
            </div>
            <p className="text-muted-foreground max-w-md mb-6">
              Reimagining the future of Events with smart technology. Creating
              joyful, stress-free celebrations for corporate and personal
              experiences.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>hello@freakychimp.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Corporate Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Kids Birthdays
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Experiential Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Office Decor
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 FreakyChimp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
