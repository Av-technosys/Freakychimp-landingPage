import { Star, Calendar, Palette } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      number: "500+",
      label: "Events Hosted",
      icon: Calendar,
      color: "from-purple-500 to-pink-500"
    },
    {
      number: "150+",
      label: "Themes Available",
      icon: Palette,
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: "1000+",
      label: "Happy Clients",
      icon: Star,
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.label}
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center mx-auto mb-6 glow-shadow`}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <div className="text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-xl text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;