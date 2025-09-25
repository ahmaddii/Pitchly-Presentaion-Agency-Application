import { useState, useRef, useEffect } from "react";

import project1 from "@/assets/projects/project1.mp4";
import project2 from "@/assets/projects/project2.mp4";
import project3 from "@/assets/projects/project3.mp4";
import project4 from "@/assets/projects/project4.mp4";

const ProjectsSection = () => {
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [containerTop, setContainerTop] = useState(0);

  // 1. Updated 'videos' array to include both source and name
  const videos = [
    { src: project1, name: "Agency Website Redesign" },
    { src: project2, name: "E-commerce Platform UI/UX" },
    { src: project3, name: "Mobile App Development" },
    { src: project4, name: "SaaS Dashboard Concept" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const updateContainerTop = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerTop(rect.top + window.scrollY);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updateContainerTop);
    updateContainerTop();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateContainerTop);
    };
  }, []);

  const getVideoStyle = (index: number) => {
    const spacing = 50; // vertical offset between stacked cards (final value)
    const scrollWindow = 800; // scroll distance per card
    
    const triggerPoint = containerTop - window.innerHeight / 2;
    const progress = Math.max(0, scrollY - triggerPoint);

    const cardScrollStart = index * scrollWindow;
    
    const cardProgress = Math.max(0, 
      Math.min(1, (progress - cardScrollStart) / scrollWindow)
    );

    const initialOffset = index * spacing;

    const translateY = initialOffset - cardProgress * spacing;

    return {
      transform: `translateY(${translateY}px)`,
      zIndex: index + 1,
      opacity: 1,
    };
  };

  return (
    <section id="our-work" className="py-20 bg-background">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal mb-16 text-center">
            Featured Projects
          </h2>

          <div ref={containerRef} className="relative min-h-[300vh]"> 
            {videos.map((video, index) => { // 2. Destructure 'video' object instead of just 'videoSrc'
              const style = getVideoStyle(index);
              return (
                <div
                  key={index}
                  className="sticky top-20 cursor-pointer" 
                  style={{
                    transform: style.transform,
                    zIndex: style.zIndex,
                  }}
                  onMouseEnter={() => {
                    setHoveredVideo(index);
                    videoRefs.current[index]?.play().catch(() => {});
                  }}
                  onMouseLeave={() => {
                    setHoveredVideo(null);
                    videoRefs.current[index]?.pause();
                  }}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <video
                      ref={(el) => (videoRefs.current[index] = el)}
                      src={video.src} // 3. Use video.src for the source
                      muted
                      playsInline
                      className={`w-full h-[60vh] object-cover transition-transform duration-700 ${
                        hoveredVideo === index ? "scale-105" : "scale-100"
                      }`}
                    />

                    <div
                      className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity duration-500 ${
                        hoveredVideo === index ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {/* 4. Display the video.name */}
                      <h4 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wider text-center px-4">
                        {video.name} 
                      </h4>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;