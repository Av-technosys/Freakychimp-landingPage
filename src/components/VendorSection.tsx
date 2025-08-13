import { Button } from "@/components/ui/button";
import { Users, Star, ShoppingBag, UserCheck } from "lucide-react";
import { useState } from "react";
import ContactPopup from "./ContactPopup";

const VendorSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const vendorTypes = [
    {
      icon: Users,
      title: "Event Planners",
      description: "Professional event coordinators and party planners",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Star,
      title: "Decorators",
      description: "Creative decoration specialists for any theme",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: ShoppingBag,
      title: "Suppliers",
      description: "Premium event supplies and equipment providers",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: UserCheck,
      title: "Service Providers",
      description: "Trusted professionals for specialized services",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Choose Your Favorite Vendor
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Select from our curated network of trusted vendors and service
            providers for your perfect event
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vendorTypes.map((vendor, index) => {
            const IconComponent = vendor.icon;
            return (
              <div
                key={vendor.title}
                className="group glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 animate-slide-up card-shadow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${vendor.color} flex items-center justify-center mx-auto mb-6 group-hover:animate-glow`}
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-3 text-center">
                  {vendor.title}
                </h3>
                <p className="text-muted-foreground text-center mb-6 text-sm">
                  {vendor.description}
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setIsPopupOpen(true)}
                >
                  View Vendors
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Popup only rendered once */}
      <ContactPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </section>
  );
};

export default VendorSection;
