import styled, { css } from "styled-components";

/* ===================== SHARED ===================== */
const sectionBase = css`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 6rem 2rem;

  @media (max-width: 768px) {
    padding: 4rem 1.2rem;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  background: linear-gradient(135deg, #a78bfa, #22d3ee);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const SectionSubtitle = styled.p`
  font-size: 1.05rem;
  color: #71717a;
  margin-bottom: 3rem;
  max-width: 500px;
`;

/* ===================== HERO ===================== */
export const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 5rem 2rem 2rem;

  @media (max-width: 768px) {
    padding: 6rem 1.2rem 2rem;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 80%, rgba(139, 92, 246, 0.05) 0%, transparent 50%);
  z-index: 0;
`;

export const HeroOrb = styled.div<{ $top?: string; $left?: string; $size?: string; $color?: string; $delay?: string }>`
  position: absolute;
  top: ${p => p.$top || "50%"};
  left: ${p => p.$left || "50%"};
  width: ${p => p.$size || "400px"};
  height: ${p => p.$size || "400px"};
  border-radius: 50%;
  background: ${p => p.$color || "rgba(139, 92, 246, 0.08)"};
  filter: blur(80px);
  animation: float 8s ease-in-out infinite;
  animation-delay: ${p => p.$delay || "0s"};
  z-index: 0;
`;

export const HeroGrid = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 4rem;
  align-items: center;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    text-align: center;
  }
`;

export const HeroContent = styled.div`
  animation: slideInLeft 1s ease forwards;

  @media (max-width: 960px) {
    order: 2;
    animation: fadeInUp 1s ease forwards;
  }
`;

export const HeroPhotoWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  animation: slideInRight 1s ease 0.3s both;

  @media (max-width: 960px) {
    order: 1;
    animation: fadeInUp 1s ease 0.2s both;
  }
`;

export const HeroPhoto = styled.div`
  position: relative;
  width: 320px;
  height: 400px;

  &::before {
    content: "";
    position: absolute;
    inset: -3px;
    border-radius: 24px;
    background: linear-gradient(135deg, #8b5cf6, #06b6d4, #8b5cf6);
    background-size: 200% 200%;
    animation: gradientShift 4s ease infinite;
    z-index: 0;
  }

  &::after {
    content: "";
    position: absolute;
    inset: -3px;
    border-radius: 24px;
    background: linear-gradient(135deg, #8b5cf6, #06b6d4);
    filter: blur(30px);
    opacity: 0.3;
    z-index: -1;
  }

  img {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 22px;
    display: block;
  }

  @media (max-width: 960px) {
    width: 220px;
    height: 280px;
  }
`;

export const HeroStatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: 50px;
  margin-bottom: 1.5rem;
  animation: fadeIn 1s ease 0.2s both;

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    animation: pulse 2s ease-in-out infinite;
  }

  span {
    font-size: 0.8rem;
    color: #22c55e;
    font-weight: 500;
  }

  @media (max-width: 960px) {
    margin: 0 auto 1.5rem;
  }
`;

export const HeroGreeting = styled.span`
  font-size: 1.1rem;
  color: #a1a1aa;
  font-weight: 400;
  margin-bottom: 0.5rem;
  display: block;
  animation: fadeIn 1s ease 0.3s both;
`;

export const HeroName = styled.h1`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 0.5rem;
  animation: fadeInUp 1s ease 0.4s both;

  span {
    background: linear-gradient(135deg, #a78bfa, #22d3ee);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const HeroTyping = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  animation: fadeIn 1s ease 0.5s both;

  .bracket {
    font-family: 'Space Grotesk', monospace;
    font-size: 1.5rem;
    color: #8b5cf6;
    font-weight: 600;
  }

  .role {
    font-family: 'Space Grotesk', monospace;
    font-size: 1.3rem;
    color: #22d3ee;
    font-weight: 500;
    border-right: 2px solid #22d3ee;
    padding-right: 4px;
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    from, to { border-color: transparent; }
    50% { border-color: #22d3ee; }
  }

  @media (max-width: 960px) {
    justify-content: center;

    .role {
      font-size: 1.1rem;
    }
  }
`;

export const HeroRole = styled.p`
  font-size: 1.05rem;
  color: #71717a;
  margin-bottom: 2rem;
  line-height: 1.7;
  max-width: 480px;
  animation: fadeInUp 1s ease 0.6s both;

  @media (max-width: 960px) {
    margin: 0 auto 2rem;
  }
`;

export const HeroTechBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
  animation: fadeInUp 1s ease 0.7s both;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const TechBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.85rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 50px;
  font-size: 0.78rem;
  font-weight: 500;
  color: #a1a1aa;
  transition: all 0.3s ease;

  .badge-icon {
    color: #a78bfa;
    font-size: 0.85rem;
    display: flex;
  }

  &:hover {
    border-color: rgba(139, 92, 246, 0.3);
    background: rgba(139, 92, 246, 0.08);
    color: #f1f1f3;
    transform: translateY(-1px);
  }
`;

export const HeroCTA = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  animation: fadeInUp 1s ease 0.8s both;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  color: #fff !important;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  text-decoration: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);
    color: #fff !important;
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  color: #f1f1f3;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-decoration: none;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
    border-color: rgba(255, 255, 255, 0.2);
    color: #f1f1f3;
  }
`;

export const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  animation: fadeIn 1s ease 1.5s both;

  span {
    font-size: 0.75rem;
    color: #71717a;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  .line {
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, #8b5cf6, transparent);
    animation: pulse 2s ease-in-out infinite;
  }
`;

/* ===================== ABOUT ===================== */
export const AboutSection = styled.section`
  ${sectionBase}
  background: linear-gradient(180deg, transparent, rgba(139, 92, 246, 0.02), transparent);
`;

export const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

export const AboutPhoto = styled.div`
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 24px;
    background: linear-gradient(135deg, #8b5cf6, #06b6d4);
    z-index: 0;
    opacity: 0.6;
  }

  img {
    position: relative;
    z-index: 1;
    width: 100%;
    aspect-ratio: 3/4;
    object-fit: cover;
    border-radius: 20px;
    display: block;
  }

  @media (max-width: 768px) {
    max-width: 250px;
    margin: 0 auto;
  }
`;

export const AboutText = styled.div`
  max-width: 720px;

  p {
    font-size: 1.05rem;
    color: #a1a1aa;
    line-height: 1.8;
    margin-bottom: 1.2rem;

    &:last-child {
      margin-bottom: 0;
    }

    strong {
      color: #a78bfa;
      font-weight: 600;
    }
  }

  @media (max-width: 768px) {
    p {
      font-size: 1rem;
    }
  }
`;

/* ===================== SKILLS ===================== */
export const SkillsSection = styled.section`
  ${sectionBase}
`;

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;

  @media (max-width: 480px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }
`;

export const SkillCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  transition: all 0.3s ease;
  cursor: default;

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(139, 92, 246, 0.3);
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(139, 92, 246, 0.1);
  }

  .icon {
    font-size: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    border-radius: 12px;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1));
    color: #a78bfa;
  }

  span {
    font-size: 0.85rem;
    font-weight: 500;
    color: #a1a1aa;
    text-align: center;
  }

  @media (max-width: 480px) {
    padding: 1rem 0.5rem;

    .icon {
      font-size: 1.5rem;
      width: 40px;
      height: 40px;
    }

    span {
      font-size: 0.75rem;
    }
  }
`;

/* ===================== PROJECTS ===================== */
export const ProjectsSection = styled.section`
  ${sectionBase}
  background: linear-gradient(180deg, transparent, rgba(6, 182, 212, 0.02), transparent);
`;

export const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProjectCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-8px);
    border-color: rgba(139, 92, 246, 0.3);
    box-shadow: 0 20px 60px rgba(139, 92, 246, 0.1);

    .project-image img {
      transform: scale(1.05);
    }

    .project-links {
      opacity: 1;
    }
  }
`;

export const ProjectImage = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 16/10;
  background: rgba(255, 255, 255, 0.02);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
`;

export const ProjectOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(10, 10, 15, 0.8), transparent 60%);
  pointer-events: none;
`;

export const ProjectLinks = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;

  a {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 1rem;
    transition: all 0.3s ease;

    &:hover {
      background: #8b5cf6;
      transform: scale(1.1);
    }
  }
`;

export const ProjectInfo = styled.div`
  padding: 1.5rem;

  h3 {
    font-size: 1.3rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #f1f1f3;
  }

  p {
    font-size: 0.9rem;
    color: #71717a;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

export const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const Tag = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.3rem 0.75rem;
  border-radius: 50px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1));
  color: #a78bfa;
  border: 1px solid rgba(139, 92, 246, 0.15);
`;

/* ===================== CONTACT ===================== */
export const ContactSection = styled.section`
  ${sectionBase}
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ContactTitle = styled.h2`
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  margin-bottom: 1rem;

  span {
    background: linear-gradient(135deg, #a78bfa, #22d3ee);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const ContactDesc = styled.p`
  font-size: 1.1rem;
  color: #71717a;
  max-width: 500px;
  margin-bottom: 2.5rem;
`;

export const ContactLinks = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

export const ContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.75rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  color: #a1a1aa;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;

  .contact-icon {
    font-size: 1.3rem;
    color: #a78bfa;
    display: flex;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(139, 92, 246, 0.3);
    color: #f1f1f3;
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(139, 92, 246, 0.1);
  }
`;