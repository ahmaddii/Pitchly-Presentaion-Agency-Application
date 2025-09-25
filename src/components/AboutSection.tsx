import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import aboutVideo from "@/assets/about-video.mp4";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const heading = sectionRef.current.querySelector("h2");
    const approachTitle = sectionRef.current.querySelector("h3");
    const button = sectionRef.current.querySelector("button");
    const video = sectionRef.current.querySelector("video");

    // Animate heading
    if (heading) {
      gsap.from(heading, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 80%",
        },
      });
    }

    // Animate approach title
    if (approachTitle) {
      gsap.from(approachTitle, {
        x: -50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: approachTitle,
          start: "top 80%",
        },
      });
    }

    // Animate button
    if (button) {
      gsap.from(button, {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: button,
          start: "top 80%",
        },
      });
    }

    // Animate video
    if (video) {
      gsap.from(video, {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: video,
          start: "top 80%",
        },
      });
    }
  }, []);

  return (
    <section ref={sectionRef} id="about-us" className="py-20 bg-accent-green text-background">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Main description */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight max-w-4xl">
              Pitchly is a Strategic Presentation Agency for Forward-Thinking Businesses that need to 
              Raise Funds, Sell and Market the Products, Explain Complex Ideas, And Hire great Talent.
            </h2>
          </div>

          {/* Approach section */}
          <div className="border-t border-background/20 pt-16">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h3 className="text-4xl font-normal mb-8">Our Approach:</h3>
                <button className="group bg-background text-accent-green px-8 py-4 rounded-full font-medium hover:bg-background/90 transition-all duration-300 flex items-center gap-2">
                  READ MORE
                  <div className="w-2 h-2 bg-current rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                </button>
              </div>
              
              <div className="relative">
                 <video
                  src={aboutVideo}
                  className="w-full h-[400px] object-cover rounded-2xl"
                  autoPlay
                  loop
                  muted
                  playsInline
                ></video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
