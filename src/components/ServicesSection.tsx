import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import servicesVideo from "@/assets/services-video.mp4";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const services = [
    {
      title: "Pitch Decks",
      description: "Compelling investor presentations that tell your story and secure funding.",
      features: ["Investor-focused narrative", "Financial modeling", "Market analysis", "Competitive positioning"]
    },
    {
      title: "Sales Presentations", 
      description: "High-converting sales materials that close deals and drive revenue.",
      features: ["Customer journey mapping", "Value proposition design", "ROI calculations", "Demo flow optimization"]
    },
    {
      title: "Brand Strategy",
      description: "Complete brand identity and messaging that resonates with your audience.",
      features: ["Brand positioning", "Visual identity", "Messaging framework", "Style guidelines"]
    },
    {
      title: "Design Systems",
      description: "Scalable design frameworks that ensure consistency across all touchpoints.",
      features: ["Component libraries", "Design tokens", "Documentation", "Implementation guides"]
    }
  ];

  // Scroll animations
  useEffect(() => {
    serviceRefs.current.forEach((el, index) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.1
        }
      );
    });

    if (videoRef.current) {
      gsap.fromTo(
        videoRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: videoRef.current,
            start: "top 80%",
          }
        }
      );
    }
  }, []);

  return (
    <section id="services" className="py-20 bg-background">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
                Services That Drive Results
              </h2>
              <p className="text-xl text-muted-foreground">
                We combine strategic thinking with beautiful design to create presentations 
                that not only look stunning but deliver measurable business outcomes.
              </p>
            </div>
            <div className="relative">
              <video
                  ref={videoRef}
                  src={servicesVideo}
                  className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
            </div>
          </div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                ref={(el) => (serviceRefs.current[index] = el)}
                className={`group p-8 border border-border rounded-2xl cursor-pointer transition-transform duration-300 ${
                  hoveredService === index ? "scale-[1.03] shadow-lg border-accent-green" : "hover:scale-[1.02] hover:shadow-md"
                }`}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    hoveredService === index ? "bg-accent-green text-background" : "bg-muted text-foreground"
                  }`}>
                    <span className="text-xl font-bold">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="text-2xl font-normal">{service.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-accent-green rounded-full"></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
