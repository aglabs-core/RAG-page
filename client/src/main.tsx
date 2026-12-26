import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./home.css";

const root = document.getElementById("root")!;

if (root.dataset.homeShell === "1") {
  // A home inteira já veio no HTML (script/build.ts). O React espera o código
  // da página chegar e assume o que está na tela, sem redesenhar.
  import("@/pages/Home")
    .then(({ default: Home }) => hydrateRoot(root, <App home={Home} />))
    .catch(() => createRoot(root).render(<App />));
} else {
  createRoot(root).render(<App />);
}
