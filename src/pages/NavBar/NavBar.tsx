import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const menus = useMemo(
    () => ["home", "profile", "skills", "academics", "projects", "getInTouch"],
    [],
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const viewportHeight = window.innerHeight;

      let current = activeSection;

      for (const id of menus) {
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const offsetTop = rect.top + window.scrollY;

        if (
          scrollPos >= offsetTop - viewportHeight / 2 &&
          scrollPos < offsetTop + el.offsetHeight - viewportHeight / 2
        ) {
          current = id;
          break;
        }
      }

      if (current !== activeSection) {
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [menus, activeSection]);

  return (
    <>
      <header className="flex justify-between items-center rounded-2xl bg-lightGray/10 sm:bg-transparent border sm:border-0 border-lightGray px-4 md:px-0 p-4 text-lightGray fixed top-[2%] left-0 w-[94%] mx-[calc(3%)] backdrop-blur-xs z-50">
        <div>
          <img
            src="/logo-hd-Photoroom.png"
            alt="Logo"
            className="size-8 sm:size-10"
            onClick={() => scrollToSection("home")}
          />
        </div>

        {/* Desktop */}
        <nav className="hidden md:flex space-x-4 rounded-2xl p-2 text-lightGray  bg-lightGray/10 backdrop-blur-xs border border-lightGray/50 shadow-md">
          {menus.map((menu) => {
            const isActive = activeSection === menu;
            return (
              <button
                key={menu}
                onClick={() => scrollToSection(menu)}
                className={`transition-all duration-700 ease-in-out ${
                  isActive
                    ? "text-white bg-brownOrange/80 px-3 py-1 rounded-lg"
                    : "hover:text-white"
                }`}
              >
                {menu.charAt(0).toUpperCase() + menu.slice(1)}
              </button>
            );
          })}
        </nav>

        <div
          className=" hidden md:block bg-brownOrange/80 px-3 py-1 rounded-lg text-white hover:bg-brownOrange transition-all duration-700 ease-in-out "
          onClick={() => scrollToSection("getInTouch")}
        >
          <button onClick={() => scrollToSection("getInTouch")}>
            Contact Me
          </button>
        </div>

        {/* Mobile toggle */}
        {isOpen ? (
          <X size={25} className=" text-lightGray md:hidden flex flex-col gap-1 " onClick={() => setIsOpen(!isOpen)} />
        ) : (
          <Menu size={25} className=" text-lightGray md:hidden flex flex-col gap-1 " onClick={() => setIsOpen(!isOpen)} />
        )}
      </header>

      {/* Mobile backdrop + menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <nav className="absolute top-[14%] right-[3%] left-[3%] w-[94%] bg-white/10 border border-white/50 backdrop-blur-xl rounded-2xl p-4 flex flex-col items-center gap-3">
            {menus.map((menu) => {
              const isActive = activeSection === menu;
              return (
                <button
                  key={menu}
                  onClick={() => scrollToSection(menu)}
                  className={`transition-all duration-700 ease-in-out w-full ${
                    isActive
                      ? "text-white bg-brownOrange/80 px-3 py-1 rounded-lg"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {menu.charAt(0).toUpperCase() + menu.slice(1)}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
