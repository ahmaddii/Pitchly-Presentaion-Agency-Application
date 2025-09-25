import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { MapPinIcon, EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaMediumM } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  // Define contact details once for clean code
  const emailAddress = "pulsarx.inc@gmail.com";
  const phoneNumber = "+923047058585"; // Use a clean, numbers-only format for the tel: link

  useEffect(() => {
    if (!sectionRef.current) return;

    const section = sectionRef.current;

    // Animate main heading
    const heading = section.querySelector("h2");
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

    // Animate contact cards
    const cards = section.querySelectorAll("div.grid > div");
    if (cards.length > 0) {
      gsap.from(cards, {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      });
    }

    // Animate footer/logo
    if (footerRef.current) {
      gsap.from(footerRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.7,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      });
    }
  }, []);

  // Tailwind classes for clickable links
  const linkClasses = "hover:text-accent-green transition-colors";
  
  // Formatted phone number for display (can differ from 'tel:' href)
  const displayPhoneNumber = "+92 304 70 58585";

  return (
    <section ref={sectionRef} id="contact-us" className="py-20 bg-background">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Large contact text */}
          <div className="text-center mb-20">
            <h2 className="hero-text">
              LET'S INNOVATE
              <br />
              Build PROJECT
              <br />
              TOGETHER
            </h2>
          </div>

          {/* Contact info */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-border pt-16">
            
            {/* Location */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
                <MapPinIcon className="w-5 h-5 text-accent-green" /> Our Location
              </h3>
              <p className="text-lg">
                242-Street 55 I8/3<br />
                Islamabad, Pakistan<br />
                House B/97 Ballo Khel St<br />
                Mianwali, Pakistan
              </p>
            </div>

            {/* Contact Info (Clickable) */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
                <EnvelopeIcon className="w-5 h-5 text-accent-green" /> Contact Info
              </h3>
              <p className="text-lg">
                <a 
                  href={`mailto:${emailAddress}`} 
                  className={`flex items-center gap-2 ${linkClasses}`}
                >
                  <EnvelopeIcon className="w-4 h-4 text-accent-green" /> {emailAddress}
                </a>
              </p>
              <p className="text-lg">
                <a 
                  href={`tel:${phoneNumber}`} 
                  className={`flex items-center gap-2 ${linkClasses}`}
                >
                  <PhoneIcon className="w-4 h-4 text-accent-green" /> {displayPhoneNumber}
                </a>
              </p>
            </div>

            {/* Social Presence */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
                Social Presence
              </h3>
              <div className="flex flex-col gap-2">
                <a href="https://www.instagram.com/" className="flex items-center gap-2 hover:text-accent-green transition-colors">
                  <FaInstagram className="w-5 h-5" /> Instagram
                </a>
                <a href="https://medium.com/@malikahmad6666666" className="flex items-center gap-2 hover:text-accent-green transition-colors">
                  <FaMediumM className="w-5 h-5" /> Medium
                </a>
                <a href="https://www.facebook.com/" className="flex items-center gap-2 hover:text-accent-green transition-colors">
                  <FaFacebookF className="w-5 h-5" /> Facebook
                </a>
                <a href="https://www.linkedin.com/in/malik-ahmad-rasheed-3768902a9/" className="flex items-center gap-2 hover:text-accent-green transition-colors">
                  <FaLinkedinIn className="w-5 h-5" /> LinkedIn
                </a>
              </div>
            </div>

            {/* Business Details (Clickable) */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
                <EnvelopeIcon className="w-5 h-5 text-accent-green" /> Business Details
              </h3>
              <p className="text-lg">
                <a 
                  href={`mailto:${emailAddress}`} 
                  className={`flex items-center gap-2 ${linkClasses}`}
                >
                  <EnvelopeIcon className="w-4 h-4 text-accent-green" /> {emailAddress}
                </a>
              </p>
              <p className="text-lg">
                <a 
                  href={`tel:${phoneNumber}`} 
                  className={`flex items-center gap-2 ${linkClasses}`}
                >
                  <PhoneIcon className="w-4 h-4 text-accent-green" /> {displayPhoneNumber}
                </a>
              </p>
            </div>
          </div>

          {/* Bottom border with logo */}
          <div ref={footerRef} className="border-t border-border mt-16 pt-8 flex items-center justify-between">
            <div className="text-4xl font-bold tracking-tight">pitchly</div>
            <p className="text-sm text-muted-foreground">© 2025 Pitchly Reserved</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;