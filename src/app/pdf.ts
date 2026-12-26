import { useState } from "react";
import pdfDados from "../assets/sequencias-logicas-tjsp.pdf?url";

const NOME = "sequencias-logicas-tjsp.pdf";

/*
 * O PDF viaja dentro da página, escrito como texto. Ele só vira arquivo quando alguém pede:
 * decodificar 3,4 MB na abertura travava o celular, e quase ninguém baixa toda vez que entra.
 */
let pronto: Promise<string> | null = null;
const preparar = () =>
  (pronto ??= (async () => {
    if (!pdfDados.startsWith("data:")) return pdfDados;
    let blob: Blob;
    try {
      /* o navegador decodifica por conta própria, fora do caminho da tela */
      blob = new Blob([await (await fetch(pdfDados)).arrayBuffer()], { type: "application/pdf" });
    } catch {
      const cru = atob(pdfDados.slice(pdfDados.indexOf(",") + 1));
      const bytes = new Uint8Array(cru.length);
      for (let i = 0; i < cru.length; i++) bytes[i] = cru.charCodeAt(i);
      blob = new Blob([bytes], { type: "application/pdf" });
    }
    return URL.createObjectURL(blob);
  })().catch((e) => {
    pronto = null;
    throw e;
  }));

export type EstadoPdf = "" | "preparando" | "falhou";

export function usePdf() {
  const [estado, setEstado] = useState<EstadoPdf>("");
  const pedir = async (f: (url: string) => void) => {
    setEstado("preparando");
    try {
      f(await preparar());
      setEstado("");
    } catch {
      setEstado("falhou");
    }
  };
  const baixar = () =>
    pedir((url) => {
      const a = document.createElement("a");
      a.href = url;
      a.download = NOME;
      document.body.append(a);
      a.click();
      a.remove();
    });
  const abrir = () => {
    /* a aba precisa nascer dentro do clique, senão o navegador a trata como propaganda */
    const aba = window.open("", "_blank");
    void pedir((url) => {
      if (aba) aba.location.href = url;
      else window.location.href = url;
    });
  };
  return { estado, baixar, abrir };
}
