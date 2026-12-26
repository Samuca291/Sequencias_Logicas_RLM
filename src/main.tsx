import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./app/app.css";
import App from "./App";
import { Rede } from "./app/Rede";
import { ligarAparencia } from "./app/guarda";
import { Documento } from "./doc/Documento";
import { ModoDoCaderno } from "./doc/modo";

/*
 * index.html?tudo desenha o caderno inteiro de uma vez, com o que é da tela e o que é do papel.
 * É pesado de propósito e não aparece em nenhum link: serve aos scripts que geram o PDF e conferem figuras e respostas.
 */
const tudo = new URLSearchParams(location.search).has("tudo");
if (!tudo) ligarAparencia();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {tudo ? (
      <ModoDoCaderno.Provider value="tudo">
        <main className="moldura mx-auto max-w-[82rem] px-5 pb-24 lg:px-8">
          <Documento />
        </main>
      </ModoDoCaderno.Provider>
    ) : (
      <Rede>
        <App />
      </Rede>
    )}
  </StrictMode>,
);
