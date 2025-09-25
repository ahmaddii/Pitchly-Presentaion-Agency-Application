import { useRef, useEffect } from "react";
import test1 from "@/assets/test1.jpg";
import test2 from "@/assets/test2.jpg";
import test3 from "@/assets/test3.jpg";
import CountUp from "react-countup";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TestimonialsSection = () => {
  const testimonialRefs = useRef<(HTMLDivElement | null)[]>([]);

  const testimonials = [
    {
      quote:
        "pitchly transformed our Series A pitch deck completely. We went from struggling to explain our vision to closing our funding round in 6 weeks. Their strategic approach is unmatched.",
      author: "Sarah Chen",
      role: "CEO & Founder",
      company: "TechFlow",
      image: test1,
    },
    {
      quote:
        "The team at pitchly doesn't just create beautiful presentations—they craft compelling narratives that resonate with investors. Our valuation increased by 40% after implementing their recommendations.",
      author: "Marcus Rodriguez",
      role: "Head of Strategy",
      company: "GrowthLabs",
      image: test2,
    },
    {
      quote:
        "Working with pitchly was like having a strategic partner. They understood our business deeply and helped us articulate our value proposition in ways we never could have imagined. So its a Very Good Experience",
      author: "Emily Watson",
      role: "VP of Business Development",
      company: "InnovateCorp",
      image: test3,
    },
  ];

  useEffect(() => {
    testimonialRefs.current.forEach((el, index) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.12,
        }
      );
    });
  }, []);

  return (
    <section className="py-20 bg-accent-green text-background">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-background/80 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what industry leaders say
              about working with pitchly.
            </p>
          </div>

          {/* Testimonials grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                ref={(el) => (testimonialRefs.current[index] = el)}
                className="bg-background/10 backdrop-blur-sm p-8 rounded-2xl border border-background/20 hover:bg-background/20 hover:scale-[1.02] hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="mb-6">
                  <svg
                    className="w-8 h-8 text-background/60 mb-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <blockquote className="text-lg leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 aspect-square">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-full h-full rounded-full object-cover bg-white"
                      onError={(e) =>
                        (e.currentTarget.src = "/default-avatar.png")
                      }
                    />
                  </div>
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-sm text-background/70">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust indicators with CountUp */}
          <div className="mt-16 pt-16 border-t border-background/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-6xl font-bold mb-2">
                  <CountUp end={500} duration={2.5} suffix="+" enableScrollSpy scrollSpyOnce />
                </div>
                <div className="text-sm text-background/70 uppercase tracking-wider">
                  Projects Delivered
                </div>
              </div>
              <div>
                <div className="text-6xl font-bold mb-2">
                  <CountUp end={2.5} duration={2.5} decimals={1} suffix="M+" enableScrollSpy scrollSpyOnce />
                </div>
                <div className="text-sm text-background/70 uppercase tracking-wider">
                  Funds Raised
                </div>
              </div>
              <div>
                <div className="text-6xl font-bold mb-2">
                  <CountUp end={98} duration={2.5} suffix="%" enableScrollSpy scrollSpyOnce />
                </div>
                <div className="text-sm text-background/70 uppercase tracking-wider">
                  Client Satisfaction
                </div>
              </div>
              <div>
                <div className="text-6xl font-bold mb-2">
                  <CountUp end={150} duration={2.5} suffix="+" enableScrollSpy scrollSpyOnce />
                </div>
                <div className="text-sm text-background/70 uppercase tracking-wider">
                  Companies Helped
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
