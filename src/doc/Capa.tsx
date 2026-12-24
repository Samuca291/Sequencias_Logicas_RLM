import { partes } from "./indice";
import { cor } from "./svg";

const PA = [2, 4, 6, 8, 10, 12];
const PG = [2, 4, 8, 16, 32, 64];

/**
 * PA e PG saindo do mesmo 2, 4, com 1 quadrado para cada unidade.
 * As medidas são em milímetros quando o desenho ocupa a capa inteira.
 */
export function Crescimento({ w = 210, h = 297, base = 268, x0 = 70, passo = 21, u = 4, l = 8, anexo = "xMidYMax slice", malha = u }: { w?: number; h?: number; base?: number; x0?: number; passo?: number; u?: number; l?: number; anexo?: string; malha?: number }) {
  let grade = "";
  for (let x = (x0 % malha) - malha; x <= w; x += malha) grade += `M${x} 0V${h}`;
  for (let y = base % malha; y <= h; y += malha) grade += `M0 ${y}H${w}`;
  const coluna = (n: number, x: number, cheia: boolean, chave: string) => {
    let d = "";
    for (let k = 1; k < n; k++) d += `M${x} ${base - k * u}h${l}`;
    return (
      <g key={chave}>
        <rect x={x + 0.9} y={base - n * u} width={l} height={n * u} fill="#d9b81c" />
        <rect x={x} y={base - n * u} width={l} height={n * u} fill={cheia ? cor.tinta : cor.papel} stroke={cor.tinta} strokeWidth={0.6} strokeLinejoin="round" />
        <path d={d} stroke={cheia ? cor.marca : cor.tinta} strokeWidth={0.28} />
        <text x={x + l / 2} y={base - n * u - 1.8} fontSize={4.6} fontWeight={600} textAnchor="middle" fill={cor.tinta}>
          {n}
        </text>
      </g>
    );
  };
  /* o pulo da PG, desenhado de um topo ao outro: a razão é a mesma e o degrau é cada vez maior */
  const topoPG = (i: number) => [x0 + i * passo + l * 1.5, base - PG[i] * u - 7.4];
  const pulo = (de: number[], para: number[], rot: string, k: string) => {
    const mx = de[0] - 1;
    const my = para[1] - 2;
    const lx = (de[0] + 2 * mx + para[0]) / 4;
    const ly = (de[1] + 2 * my + para[1]) / 4;
    return (
      <g key={k}>
        <path d={`M${de[0]} ${de[1]}Q${mx} ${my} ${para[0] - 1.4} ${para[1]}`} fill="none" stroke={cor.verm} strokeWidth={0.75} strokeLinecap="round" />
        <path d={`M${para[0] - 0.2} ${para[1]}l-3 -1.5v3z`} fill={cor.verm} />
        <rect x={lx - 5.6} y={ly - 2.8} width={9.4} height={5.4} rx={2.7} fill={cor.papel} stroke={cor.verm} strokeWidth={0.4} />
        <text x={lx - 0.9} y={ly + 1.3} fontSize={3.9} fontWeight={600} textAnchor="middle" fill={cor.verm}>
          {rot}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Duas sequências que começam em 2 e 4. A PA, somando 2, chega a 12 no sexto termo. A PG, dobrando, chega a 64." preserveAspectRatio={anexo}>
      <path d={grade} stroke="#e9c92f" strokeWidth={0.22} fill="none" />
      {PA.map((n, i) => coluna(n, x0 + i * passo, false, `a${i}`))}
      {PG.map((n, i) => coluna(n, x0 + i * passo + l, true, `g${i}`))}
      {[2, 3, 4].map((i) => pulo(topoPG(i), topoPG(i + 1), "×2", `p${i}`))}
      <path d={`M${x0 - 6} ${base}H${x0 + 6 * passo}`} stroke={cor.tinta} strokeWidth={0.8} />
      {PA.map((_, i) => (
        <g key={i}>
          <circle cx={x0 + i * passo + l} cy={base + 6.4} r={3.3} fill={cor.azul} />
          <text x={x0 + i * passo + l} y={base + 7.95} fontSize={4.4} fontWeight={600} textAnchor="middle" fill={cor.papel}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Capa() {
  return (
    <section className="capa so-papel">
      <Crescimento />
      <div className="capa-texto">
        <h1>
          Sequências{" "}
          <br />
          lógicas
        </h1>
        <p className="capa-sub">PA, PG e os outros padrões que a VUNESP cobra, com cada conta explicada.</p>
        <p className="capa-cargo">Escrevente Técnico Judiciário do TJSP</p>
      </div>
      <p className="capa-legenda">
        As duas filas começam em 2 e 4. A branca soma 2. A escura multiplica por 2.
      </p>
    </section>
  );
}

declare global {
  interface Window {
    __paginas?: Record<string, number>;
  }
}

export function IndicePapel() {
  const pg = typeof window === "undefined" ? {} : (window.__paginas ?? {});
  return (
    <section className="indice so-papel">
      <h2>O que tem aqui</h2>
      <div className="indice-colunas">
        {partes.map((p) => (
          <div key={p.id} className="indice-parte">
            <a href={`#${p.id}`} className="titulo">
              <span>
                Parte {p.n}. {p.t}
              </span>
              <b>{pg[p.id] ?? ""}</b>
            </a>
            {p.s.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}>
                <span>
                  <i>
                    {p.n}.{i + 1}
                  </i>
                  {s.t}
                </span>
                <b>{pg[s.id] ?? ""}</b>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
