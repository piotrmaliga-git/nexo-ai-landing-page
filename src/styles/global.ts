import { createGlobalStyle, styled } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: dark;
    --background: #0b0e24;
    --text: #f2f4ff;
    --muted: #a9b0d8;
    --dim: #777fae;
    --violet: #8b7cff;
    --cyan: #3fd8e6;
    --border: rgba(164, 174, 231, .14);
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: var(--background); color: var(--text); font-family: "Inter Variable", "Segoe UI", Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; }
  body::before { content: ""; position: absolute; inset: 0 0 auto; height: 900px; pointer-events: none; background: radial-gradient(ellipse at 70% 26%, rgba(86, 73, 204, .14), transparent 38%), radial-gradient(ellipse at 14% 10%, rgba(72, 81, 169, .1), transparent 35%); }
  a { color: inherit; text-decoration: none; }
  a:focus-visible { outline: 2px solid var(--cyan); outline-offset: 5px; }
  h1, h2, h3, p { margin-top: 0; }
  main:focus { outline: none; }

  [data-theme="light"] { color-scheme: light; --background: #f4f6ff; --text: #171c3b; --muted: #505b7f; --dim: #687397; --border: rgba(57, 67, 117, .17); }
  [data-theme="light"] body::before { background: radial-gradient(ellipse at 70% 26%, rgba(128, 115, 239, .13), transparent 38%), radial-gradient(ellipse at 14% 10%, rgba(68, 186, 210, .08), transparent 35%); }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition-duration: .01ms !important; }
  }
`;

export const PageShell = styled.div`
  overflow: hidden;
  position: relative;
`;

export const SkipLink = styled.a`
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 20;
  padding: 12px 16px;
  background: #f2f4ff;
  color: #10152f;
  border-radius: 6px;
  transform: translateY(-160%);
  &:focus {
    transform: translateY(0);
  }
`;
