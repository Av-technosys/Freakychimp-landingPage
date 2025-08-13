import { useState, useEffect } from "react";

const CountdownTimer = () => {
  const [time, setTime] = useState({
    days: 44,
    hours: 23,
    minutes: 59,
    seconds: 55,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prevTime) => {
        let { days, hours, minutes, seconds } = prevTime;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 py-1 gradient-text">
          The Magic Begins In
        </h2>

        <div className="flex justify-center items-center gap-8 mt-12">
          {[
            { label: "Days", value: time.days },
            { label: "Hours", value: time.hours },
            { label: "Mins", value: time.minutes },
            { label: "Secs", value: time.seconds },
          ].map((item, index) => (
            <div
              key={item.label}
              className="text-center animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white card-shadow rounded-2xl p-6 md:p-8 min-w-[120px]">
                <div className="text-4xl md:text-6xl font-bold gradient-text mb-2">
                  {item.value.toString().padStart(2, "0")}
                </div>
                <div className="text-muted-foreground font-medium">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
