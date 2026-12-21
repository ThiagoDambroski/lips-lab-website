import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./styles/fonts.css";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);

const warning = document.createElement("section");
warning.className = "narrow-screen-warning";
warning.lang = "pt-PT";
const title = document.createElement("strong");
title.textContent = "Tamanho de ecrã não suportado";
const message = document.createElement("p");
message.textContent = "Alarga a janela ou roda o dispositivo para continuar.";
warning.append(title, message);
rootElement.after(warning);

const warningStyles = document.createElement("style");
warningStyles.textContent = `
  .narrow-screen-warning {
    display: none;
  }

  @media (width < 240px) {
    body {
      min-width: 0;
    }

    #root {
      display: none;
    }

    .narrow-screen-warning {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1rem;
      min-height: 100vh;
      min-height: 100dvh;
      padding: 16px 7vw;
      text-align: center;
      overflow-wrap: anywhere;
      font-size: 14px;
      line-height: 1.4;
    }

    .narrow-screen-warning strong {
      color: #b30e1f;
      font-size: 17px;
    }
  }
`;
document.head.append(warningStyles);
