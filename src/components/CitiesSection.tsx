import { MapPin, Building2 } from "lucide-react";

const CitiesSection = () => {
  const cities = [
    {
      name: "Dallas",
      description: "Bringing magical experiences to the Big region",
      icon: Building2,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Coming Soon",
      description: "More cities across the world",
      icon: MapPin,
      color: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-white">
          Starting Our Magic in
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {cities.map((city, index) => {
            const IconComponent = city.icon;
            return (
              <div
                key={city.name}
                className="glass-card rounded-3xl p-8 hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${city.color} flex items-center justify-center mx-auto mb-6`}
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {city.name}
                </h3>
                <p className="text-white/80">{city.description}</p>
              </div>
            );
          })}
        </div>

        {/* <div className="mt-12">
          <p className="text-white/70 text-lg">
            More cities coming soon across India! ✨
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default CitiesSection;
