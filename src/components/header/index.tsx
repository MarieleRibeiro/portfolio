import { useState, useEffect } from "react";
import { Nav, Logo, NavLinks, NavLink } from "./styles";

const SECTIONS = [
  { id: "hero", label: "Início" },
  { id: "about", label: "Sobre" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projetos" },
  { id: "contact", label: "Contato" },
];

export function Header() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Nav>
      <Logo onClick={() => scrollTo("hero")}>MR</Logo>
      <NavLinks>
        {SECTIONS.map(({ id, label }) => (
          <NavLink
            key={id}
            $active={activeSection === id}
            onClick={() => scrollTo(id)}
            className={id === "hero" ? "hide-mobile" : ""}
          >
            {label}
          </NavLink>
        ))}
      </NavLinks>
    </Nav>
  );
}
