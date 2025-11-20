// src/global.js
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  /* Global styles go here */
  *, body{
    margin: 0;
    padding: 0;
  }
    @font-face {
    font-family: 'Digital-7';
    src: url('/fonts/digital-7.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
  }
`;
export default GlobalStyle;
