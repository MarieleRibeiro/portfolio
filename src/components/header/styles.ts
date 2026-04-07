import styled from "styled-components";

export const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    padding: 0.8rem 1.2rem;
  }
`;

export const Logo = styled.a`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #a78bfa, #22d3ee);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  letter-spacing: -0.5px;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.8;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

export const NavLink = styled.a<{ $active?: boolean }>`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${(props) => (props.$active ? "#a78bfa" : "#a1a1aa")};
  cursor: pointer;
  position: relative;
  padding: 0.25rem 0;
  transition: color 0.3s ease;
  text-decoration: none;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 0;
    width: ${(props) => (props.$active ? "100%" : "0")};
    height: 2px;
    background: linear-gradient(135deg, #8b5cf6, #06b6d4);
    border-radius: 1px;
    transition: width 0.3s ease;
  }

  &:hover {
    color: #f1f1f3;

    &::after {
      width: 100%;
    }
  }

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }

  @media (max-width: 480px) {
    &.hide-mobile {
      display: none;
    }
  }
`;
