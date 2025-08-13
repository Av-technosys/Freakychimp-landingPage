import { Button } from "@/components/ui/button";
import { Users, PartyPopper, Film, Package } from "lucide-react";
import corporateWellness from "@/assets/corporate-wellness.jpg";
import kidsBirthday from "@/assets/kids-birthday.jpg";
import movieTheater from "@/assets/movie-theater.jpg";
import officeDecor from "@/assets/office-decor.jpg";

const Services = () => {
  const services = [
    {
      id: "kids-birthdays",
      icon: PartyPopper,
      emoji: "🦸‍♂️",
      title: "Theme-based Kids Birthdays",
      description: "From superhero adventures to princess parties - 150+ magical themes for unforgettable celebrations",
      image: kidsBirthday,
      delay: "0s"
    },
    {
      id: "corporate-events",
      icon: Users,
      emoji: "🧘‍♂️",
      title: "Corporate Events",
      description: "Employee wellness events, team building experiences, and corporate celebrations that boost morale",
      image: corporateWellness,
      delay: "0.2s"
    },
    {
      id: "experiential-events",
      icon: Film,
      emoji: "🎬",
      title: "Experiential Events",
      description: "Kids spa parties, personal movie theater experiences, and unique interactive activities",
      image: movieTheater,
      delay: "0.4s"
    },
    {
      id: "products",
      icon: Package,
      emoji: "🎨",
      title: "Products",
      description: "Office Decor DIY Kits & supplies for creating beautiful and inspiring workspaces",
      image: officeDecor,
      delay: "0.6s"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive event solutions tailored to create memorable experiences for every occasion
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group relative overflow-hidden rounded-3xl card-shadow hover:scale-105 transition-all duration-500 animate-slide-up"
                style={{ animationDelay: service.delay }}
              >
                <div className="aspect-[4/3] relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{service.emoji}</span>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-white/90 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <Button variant="glass" className="group-hover:bg-white/30">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;