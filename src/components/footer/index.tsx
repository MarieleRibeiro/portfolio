import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FooterContainer, FooterText, FooterSocials } from "./styles";

export function Footer() {
  return (
    <FooterContainer>
      <FooterText>
        © 2026 — Feito com 💜 por <span>Mariele Ribeiro</span>
      </FooterText>
      <FooterSocials>
        <a
          href="https://github.com/MarieleRibeiro"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/mariele-ribeiro/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </FooterSocials>
    </FooterContainer>
  );
}

// Keep backwards compatibility
export { Footer as MediaContacts };
