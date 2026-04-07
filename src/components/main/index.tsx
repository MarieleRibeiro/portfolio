import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaExternalLinkAlt } from "react-icons/fa";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiFlutter,
  SiDart,
  SiStyledcomponents,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiFigma,
  SiHtml5,
  SiCss3,
} from "react-icons/si";

import photo from "../../assets/photo001.jpeg";
import projectMoney from "../../assets/project01.01.png";
import projectCinebox from "../../assets/project_cinebox.png";
import projectTechtaste from "../../assets/project_techtaste.png";

import {
  // Hero
  HeroSection,
  HeroBg,
  HeroOrb,
  HeroGrid,
  HeroContent,
  HeroPhotoWrapper,
  HeroPhoto,
  HeroStatusBadge,
  HeroGreeting,
  HeroName,
  HeroTyping,
  HeroRole,
  HeroTechBadges,
  TechBadge,
  HeroCTA,
  PrimaryButton,
  SecondaryButton,
  ScrollIndicator,
  // About
  AboutSection,
  AboutGrid,
  AboutPhoto,
  AboutText,
  SectionTitle,
  SectionSubtitle,
  // Skills
  SkillsSection,
  SkillsGrid,
  SkillCard,
  // Projects
  ProjectsSection,
  ProjectsGrid,
  ProjectCard,
  ProjectImage,
  ProjectOverlay,
  ProjectLinks,
  ProjectInfo,
  ProjectTags,
  Tag,
  // Contact
  ContactSection,
  ContactTitle,
  ContactDesc,
  ContactLinks,
  ContactLink,
} from "./styles";

const SKILLS = [
  { name: "React", icon: <SiReact /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Flutter", icon: <SiFlutter /> },
  { name: "Dart", icon: <SiDart /> },
  { name: "HTML5", icon: <SiHtml5 /> },
  { name: "CSS3", icon: <SiCss3 /> },
  { name: "Styled Comp.", icon: <SiStyledcomponents /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "Figma", icon: <SiFigma /> },
];

const PROJECTS = [
  {
    name: "Money Transfer",
    description:
      "Aplicação de conversão e transferência de moedas com integração de APIs de câmbio em tempo real. Interface responsiva e otimizada para uma experiência fluida.",
    image: projectMoney,
    tags: ["React", "TypeScript", "Styled Components", "Axios"],
    liveUrl: "https://money-transfer-1nr8oed42-marieleribeiros-projects.vercel.app",
    repoUrl: "https://github.com/MarieleRibeiro/MoneyTransfer",
  },
  {
    name: "CineBox",
    description:
      "App de filmes com sistema de favoritos, busca inteligente, autenticação Google e integração com API TMDB. Arquitetura limpa com Riverpod.",
    image: projectCinebox,
    tags: ["Flutter", "Dart", "Riverpod", "TMDB API"],
    liveUrl: "https://github.com/MarieleRibeiro/cineBox",
    repoUrl: "https://github.com/MarieleRibeiro/cineBox",
  },
  {
    name: "TechTaste",
    description:
      "Aplicativo de delivery de comida com navegação por categorias, carrinho de compras funcional e design moderno. Gerenciamento de estado com Provider.",
    image: projectTechtaste,
    tags: ["Flutter", "Dart", "Provider", "Clean Arch"],
    liveUrl: "https://github.com/MarieleRibeiro/app-techTaste",
    repoUrl: "https://github.com/MarieleRibeiro/app-techTaste",
  },
];

export function Main() {
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <HeroSection id="hero">
        <HeroBg />
        <HeroOrb $top="10%" $left="15%" $size="500px" $color="rgba(139, 92, 246, 0.08)" $delay="0s" />
        <HeroOrb $top="60%" $left="75%" $size="400px" $color="rgba(6, 182, 212, 0.06)" $delay="2s" />
        <HeroOrb $top="80%" $left="30%" $size="300px" $color="rgba(139, 92, 246, 0.04)" $delay="4s" />

        <HeroGrid>
          <HeroContent>
            <HeroStatusBadge>
              <div className="dot" />
              <span>Disponível para oportunidades</span>
            </HeroStatusBadge>

            <HeroGreeting>Olá, eu sou</HeroGreeting>
            <HeroName>
              Mariele <span>Ribeiro</span>
            </HeroName>

            <HeroTyping>
              <span className="bracket">&lt;</span>
              <span className="role">Front-end & Mobile Dev</span>
              <span className="bracket">/&gt;</span>
            </HeroTyping>

            <HeroRole>
              Transformo ideias em interfaces intuitivas e experiências digitais que encantam. Apaixonada por código limpo e design moderno.
            </HeroRole>

            <HeroTechBadges>
              <TechBadge><span className="badge-icon"><SiReact /></span> React</TechBadge>
              <TechBadge><span className="badge-icon"><SiFlutter /></span> Flutter</TechBadge>
              <TechBadge><span className="badge-icon"><SiTypescript /></span> TypeScript</TechBadge>
              <TechBadge><span className="badge-icon"><SiNextdotjs /></span> Next.js</TechBadge>
            </HeroTechBadges>

            <HeroCTA>
              <PrimaryButton onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                Ver Projetos ↓
              </PrimaryButton>
              <SecondaryButton onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Entre em Contato
              </SecondaryButton>
            </HeroCTA>
          </HeroContent>

          <HeroPhotoWrapper>
            <HeroPhoto>
              <img src={photo} alt="Mariele Ribeiro" />
            </HeroPhoto>
          </HeroPhotoWrapper>
        </HeroGrid>

        <ScrollIndicator>
          <span>scroll</span>
          <div className="line" />
        </ScrollIndicator>
      </HeroSection>

      {/* ===== ABOUT ===== */}
      <AboutSection id="about">
        <div className="animate-on-scroll">
          <SectionTitle>Sobre Mim</SectionTitle>
          <SectionSubtitle>Conheça um pouco da minha história</SectionSubtitle>
        </div>
        <AboutText className="animate-on-scroll">
            <p>
              E aí! Sou a Mari 👋 — uma dev que descobriu na programação a melhor forma de 
              unir criatividade com lógica. Tudo começou em 2020, quando alguém da família que já 
              trabalhava na área me mostrou esse mundo. O que era curiosidade virou paixão, 
              e a paixão virou carreira.
            </p>
            <p>
              Sou daquelas que perde a noção do tempo ajustando um pixel, debugando um estado 
              que não faz sentido, ou testando aquela animação "só mais uma vez". Pra mim, 
              o melhor do front-end é ver o código ganhar vida na tela.
            </p>
            <p>
              No dia a dia, trabalho com <strong>React</strong>, <strong>TypeScript</strong> e <strong>Next.js</strong> no 
              web, e com <strong>Flutter</strong> no mobile — sempre buscando aquele equilíbrio 
              entre um código limpo e uma interface que faça o usuário pensar "que bonito isso".
            </p>
            <p>
              Quando não estou codando, provavelmente estou estudando algo novo, 
              fuçando em algum projeto paralelo ou tomando aquele café que já é o quinto do dia ☕
            </p>
          </AboutText>
      </AboutSection>

      {/* ===== SKILLS ===== */}
      <SkillsSection id="skills">
        <div className="animate-on-scroll">
          <SectionTitle>Skills & Tecnologias</SectionTitle>
          <SectionSubtitle>As ferramentas que uso no dia a dia</SectionSubtitle>
        </div>
        <SkillsGrid className="animate-on-scroll">
          {SKILLS.map((skill) => (
            <SkillCard key={skill.name}>
              <div className="icon">{skill.icon}</div>
              <span>{skill.name}</span>
            </SkillCard>
          ))}
        </SkillsGrid>
      </SkillsSection>

      {/* ===== PROJECTS ===== */}
      <ProjectsSection id="projects">
        <div className="animate-on-scroll">
          <SectionTitle>Projetos</SectionTitle>
          <SectionSubtitle>Alguns dos meus trabalhos mais recentes</SectionSubtitle>
        </div>
        <ProjectsGrid>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} className="animate-on-scroll">
              <ProjectImage className="project-image">
                <img src={project.image} alt={project.name} />
                <ProjectOverlay />
                <ProjectLinks className="project-links">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <FaGithub />
                  </a>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Ver projeto">
                    <FaExternalLinkAlt />
                  </a>
                </ProjectLinks>
              </ProjectImage>
              <ProjectInfo>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ProjectTags>
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </ProjectTags>
              </ProjectInfo>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </ProjectsSection>

      {/* ===== CONTACT ===== */}
      <ContactSection id="contact">
        <div className="animate-on-scroll">
          <ContactTitle>
            Vamos <span>trabalhar juntos</span>?
          </ContactTitle>
          <ContactDesc>
            Estou sempre aberta a novos projetos e oportunidades. Não hesite em entrar em contato!
          </ContactDesc>
        </div>
        <ContactLinks className="animate-on-scroll">
          <ContactLink href="mailto:marieleribeirocontato@gmail.com">
            <span className="contact-icon"><FaEnvelope /></span>
            marieleribeirocontato@gmail.com
          </ContactLink>
          <ContactLink href="https://github.com/MarieleRibeiro" target="_blank" rel="noreferrer">
            <span className="contact-icon"><FaGithub /></span>
            GitHub
          </ContactLink>
          <ContactLink href="https://www.linkedin.com/in/mariele-ribeiro/" target="_blank" rel="noreferrer">
            <span className="contact-icon"><FaLinkedin /></span>
            LinkedIn
          </ContactLink>
        </ContactLinks>
      </ContactSection>
    </>
  );
}
