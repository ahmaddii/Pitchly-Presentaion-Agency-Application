import { useState, useRef, useEffect } from "react";
import WaterWaveButton from "./WaterWaveButton";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const stepRefs = useRef<HTMLDivElement[]>([]);

  const contactEmail = "pulsarx.inc@gmail.com";

  const processSteps = [
    {
      number: "01",
      title: "Discovery",
      description:
      "We start by understanding your business, audience, and objectives through detailed workshops and stakeholder interviews.",
      details: ["Stakeholder interviews", "Market research", "Competitive analysis", "Goal definition"],
    },
    {
      number: "02",
      title: "Strategy",
      description:
      "We develop a strategic narrative and messaging framework that aligns with your business objectives and resonates with your audience.",
      details: ["Narrative development", "Message architecture", "Content strategy", "Visual direction"],
    },
    {
      number: "03",
      title: "Design",
      description:
      "Our design team creates visually stunning presentations that bring your story to life with compelling visuals and intuitive flow.",
      details: ["Visual design", "Slide architecture", "Data visualization", "Animation planning"],
    },
    {
      number: "04",
      title: "Refinement",
      description:
      "We iterate based on your feedback and testing to ensure the final presentation delivers maximum impact and achieves your goals.",
      details: ["Client feedback integration", "A/B testing", "Performance optimization", "Final delivery"],
    },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    stepRefs.current.forEach((stepEl, index) => {
      gsap.fromTo(
        stepEl,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stepEl,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.1,
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">Our Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that delivers exceptional results every time. From strategy to execution, we guide
              you through every step.
            </p>
          </div>

          {/* Process steps */}
          <div className="space-y-16">
            {processSteps.map((step, index) => (
              <div
                key={index}
                ref={(el) => (stepRefs.current[index] = el!)}
                className={`group cursor-pointer transition-all duration-500 ${
                  activeStep === index ? "scale-[1.02]" : ""
                }`}
                onClick={() => setActiveStep(index)}
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  {/* Step number and title */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-6 mb-4">
                      <div
                        className={`text-6xl font-bold transition-colors duration-300 ${
                          activeStep === index ? "text-accent-green" : "text-muted-foreground"
                        }`}
                      >
                        {step.number}
                      </div>
                      <div
                        className={`w-px h-16 transition-colors duration-300 ${
                          activeStep === index ? "bg-accent-green" : "bg-border"
                        }`}
                      ></div>
                    </div>
                    <h3 className="text-3xl font-normal mb-2">{step.title}</h3>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-5">
                    <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>

                  {/* Details */}
                  <div className="lg:col-span-4">
                    <div
                      className={`transition-all duration-300 ${
                        activeStep === index
                          ? "opacity-100 transform translate-y-0"
                          : "opacity-60 transform translate-y-2"
                      }`}
                    >
                      <div className="space-y-3">
                        {step.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center gap-3">
                            <div
                              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                                activeStep === index ? "bg-accent-green" : "bg-muted-foreground"
                              }`}
                            ></div>
                            <span className="text-sm">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                {index < processSteps.length - 1 && <div className="mt-16 h-px bg-border"></div>}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-20">
            <h3 className="text-2xl font-normal mb-6">Ready to get started?</h3>
            
            {/* 🚀 Pass mailto link to WaterWaveButton 🚀 */}
            {/* Assuming WaterWaveButton accepts 'href' or 'as="a"' or simply wraps its children in a standard anchor tag */}
            <a href={`mailto:${contactEmail}?subject=Inquiry%20About%20Starting%20a%20Project`} className="inline-block">
                <WaterWaveButton>Start Your Project</WaterWaveButton>
            </a>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;