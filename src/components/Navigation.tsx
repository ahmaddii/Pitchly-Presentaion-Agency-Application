import { useState, useEffect } from "react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Services", "Our Work", "About Us", "Insights", "Contact Us"];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      setTimeout(() => {
        const navHeight = 80;
        const targetPosition = section.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPosition, behavior: "smooth" });
      }, 50);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/20" : ""
        }`}
      >
        <div className="section-padding py-6 flex items-center justify-between relative">
          {/* Logo */}
          <div className="text-2xl font-bold tracking-tight z-50">Pitchly</div>

          {/* Desktop Menu */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              className={`
                flex items-center space-x-8 px-8 py-3 
                bg-white/10 backdrop-blur-lg rounded-full 
                shadow-lg border border-white/20 
                transition-all duration-300
                ${isScrolled ? "bg-white/10" : "bg-white/0"}
              `}
            >
              {navItems.map((item, index) => {
                const id = item.toLowerCase().replace(/\s+/g, "-");
                return (
                  <a
                    key={index}
                    href={`#${id}`}
                    onClick={(e) => handleNavClick(e, id)}
                    className="text-l font-normal text-white hover:text-accent-green transition-colors duration-200 relative group"
                    style={{ textShadow: "0 0 5px rgba(0, 0, 0, 0.5)" }}
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-green group-hover:w-full transition-all duration-300 rounded-full"></span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 flex flex-col justify-center items-center gap-1 z-60 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></div>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-white/5 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden
          ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col pt-[100px] p-6 space-y-4">
          {navItems.map((item, index) => {
            const id = item.toLowerCase().replace(/\s+/g, "-");
            return (
              <a
                key={index}
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                className="text-xl font-semibold text-white hover:text-accent-green transition-colors duration-200 p-2 rounded-lg relative group"
                style={{ textShadow: "0 0 3px rgba(0, 0, 0, 0.5)" }}
              >
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative z-10">{item}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navigation;
