import { Button } from "@/components/ui/button";
import { Mail, Briefcase } from "lucide-react";

const WorkWithUsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-12 card-shadow">
          <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <Briefcase className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-4xl font-bold mb-6 gradient-text">
            Want to work with us?
          </h2>

          <p className="text-xl text-muted-foreground mb-8">
            Redefining the future of events with smart technology, crafting
            joyful, stress-free celebrations for both corporate and personal
            occasions.
          </p>

          <a href="mailto:hello@freakychimp.com">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              <Mail className="w-5 h-5 mr-3" />
              hello@freakychimp.com
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default WorkWithUsSection;
