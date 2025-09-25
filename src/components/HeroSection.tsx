import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import heroVideo1 from "@/assets/hero-video1.mp4";
import heroVideo2 from "@/assets/hero-video2.mp4";
import heroVideo3 from "@/assets/hero-video3.mp4";

gsap.registerPlugin(ScrollTrigger);

const videos = [heroVideo1, heroVideo2, heroVideo3];

const HeroSection = () => {
  const [videoIndex, setVideoIndex] = useState(0);
  const timeoutRef = useRef<any>(null);
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const textRefs = useRef<HTMLDivElement[]>([]);
  const floatingRefs = useRef<HTMLDivElement[]>([]);

  // Autoplay videos
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  useEffect(() => {
    const current = videoRefs.current[videoIndex];
    if (current) {
      current.currentTime = 0;
      current.play().catch(() => console.warn("Autoplay prevented"));
    }
  }, [videoIndex]);

  const startAutoPlay = () => {
    stopAutoPlay();
    timeoutRef.current = setInterval(() => {
      nextVideo();
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (timeoutRef.current) clearInterval(timeoutRef.current);
  };

  const prevVideo = () => {
    setVideoIndex((prev) => (prev - 1 + videos.length) % videos.length);
    startAutoPlay();
  };

  const nextVideo = () => {
    setVideoIndex((prev) => (prev + 1) % videos.length);
    startAutoPlay();
  };

  // GSAP animations
  useEffect(() => {
    // Text reveal animation
    textRefs.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });

    // Floating elements animation
    floatingRefs.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 0 },
        {
          y: 20,
          repeat: -1,
          yoyo: true,
          duration: 3 + i, // slightly different speed for each
          ease: "sine.inOut",
        }
      );
    });
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background videos */}
      <div className="absolute inset-0 w-full h-full">
        {videos.map((video, i) => (
          <video
            key={i}
            ref={(el) => (videoRefs.current[i] = el!)}
            src={video}
            muted
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              i === videoIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Floating elements */}
      <div
        ref={(el) => el && floatingRefs.current.push(el)}
        className="absolute top-1/4 left-1/4 w-16 h-16 bg-accent-green rounded-lg"
      ></div>
      <div
        ref={(el) => el && floatingRefs.current.push(el)}
        className="absolute top-1/3 right-1/4 w-12 h-12 bg-accent-orange rounded-full"
      ></div>
      <div
        ref={(el) => el && floatingRefs.current.push(el)}
        className="absolute bottom-1/3 left-1/3 w-20 h-20 bg-accent-blue rounded-lg"
      ></div>

      {/* Hero content */}
      <div className="relative z-10 pt-32 pb-40 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Hero text */}
          <div className="space-y-4">
            <h1
              ref={(el) => el && textRefs.current.push(el)}
              className="hero-text text-white text-5xl md:text-6xl lg:text-7xl font-bold"
            >
              WE CRAFT
            </h1>
            <h1
              ref={(el) => el && textRefs.current.push(el)}
              className="hero-text text-white text-5xl md:text-6xl lg:text-7xl font-bold"
            >
              IMPACTFUL
            </h1>
            <h1
              ref={(el) => el && textRefs.current.push(el)}
              className="hero-text text-white text-5xl md:text-6xl lg:text-7xl font-bold"
            >
              BUSINESSES STORIES
            </h1>
          </div>

          {/* Subtext + Start Project button */}
          <div className="flex flex-wrap items-end justify-between gap-8 mt-16">
            <div className="max-w-md text-white">
              <p className="text-lg mb-2">For Public and Private Companies</p>
              <p className="text-lg">From the First Pitch Desk to IPO RoadShow</p>
            </div>

            <a
              href="mailto:pulsarx.inc@gmail.com?subject=Start Project Inquiry&body=Hello,%0D%0A%0D%0AI am interested in starting a project with you.%0D%0A%0D%0ABest regards,"
              className="group relative overflow-hidden bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-2"
            >
              Start The Project
              <div className="w-2 h-2 bg-current rounded-full group-hover:scale-150 transition-transform duration-300"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Side scroll buttons */}
      <button
        onClick={prevVideo}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center text-3xl font-bold transition z-20"
      >
        ‹
      </button>
      <button
        onClick={nextVideo}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center text-3xl font-bold transition z-20"
      >
        ›
      </button>

      {/* Scrolling marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary text-primary-foreground py-4 overflow-hidden z-0">
        <div className="flex whitespace-nowrap animate-marquee">
          {["WE DESIGN STORIES", "WE BUILD TRUST", "WE DRIVE GROWTH", "FUNDING PITCHES", "PRODUCT LAUNCHES"].map((text, i) => (
            <span key={i} className="text-6xl font-bold tracking-wider px-8">
              {text}
            </span>
          ))}
          {/* duplicate for seamless loop */}
          {["WE DESIGN STORIES", "WE BUILD TRUST", "WE DRIVE GROWTH", "FUNDING PITCHES", "PRODUCT LAUNCHES"].map((text, i) => (
            <span key={i + 5} className="text-6xl font-bold tracking-wider px-8">
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
