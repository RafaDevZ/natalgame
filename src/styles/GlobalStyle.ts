import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { min-width: 320px; background: ${({ theme }) => theme.colors.background}; }
  body {
    margin: 0;
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
    -webkit-font-smoothing: antialiased;
  }
  button, input, textarea, select { font: inherit; }
  button:focus-visible, a:focus-visible { outline: 2px solid ${({ theme }) => theme.colors.accent}; outline-offset: 4px; }
  ::selection { background: ${({ theme }) => theme.colors.accentRed}; color: ${({ theme }) => theme.colors.text}; }
`
