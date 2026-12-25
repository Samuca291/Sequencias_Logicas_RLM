/*
 * O passo a passo de uma figura.
 *
 * Cada figura com duas notas ou mais tem uma lista de passos, um para cada nota e na mesma ordem.
 * A nota continua sendo “o que eu faço”. O passo acrescenta um nome, o motivo, os quadros com a conta
 * e, quando cabe, uma conferência e o erro que costuma acontecer ali.
 *
 * Marcação do texto, a mesma das notas das figuras:
 *   **negrito**   @r{vermelho: o que acontece de um termo para outro}
 *   @p{azul: posição ou quantidade de pulos}   @v{verde: confere}   a_{10}   2^{8}
 */

/** [valor, o que é, cor]. Cor: "p" azul, "r" vermelho, "v" verde, "m" amarelo. */
export type Parte = [number, string, string?];

export type Visual = (
  | {
      /** Conta desmontada: “3{o 1º termo} + 9{pulos|p} * 2{razão|r} = 21{o 10º termo}”. */
      k: "conta";
      e: string;
    }
  | {
      /** Caixas ligadas por pulos: sai de `ini` e aplica cada operação. Os valores são calculados. */
      k: "cadeia";
      ini: string;
      ops: string[];
      alvo?: number[];
      sob?: (string | null)[];
    }
  | {
      /** Divisão com resto, desenhada em blocos. `q` e `r` dizem o que o quociente e o resto significam aqui. */
      k: "div";
      n: number;
      d: number;
      q: string;
      r: string;
      un?: string;
    }
  | {
      /** Um total repartido em pedaços que somam esse total. */
      k: "partes";
      total: number;
      p: Parte[];
      un?: string;
    }
  | {
      /** Tira de casas: ciclo, letras, algarismos. */
      k: "tira";
      c: string[];
      pos?: true | (string | number | null)[];
      alvo?: number[];
      claro?: number[];
      risca?: number[];
      /** Corte grosso depois destas casas: onde um bloco termina. */
      corte?: number[];
      sob?: (string | null)[];
    }
  | {
      /** O caminho que escapa e o caminho certo, lado a lado. */
      k: "duelo";
      ruim: [string, string];
      bom: [string, string];
    }
  | {
      /** Linhas de conta com letra, que a máquina não refaz sozinha: [linha, comentário]. */
      k: "linhas";
      l: [string, string][];
    }
) & { leg?: string };

export type Passo = {
  /** Nome curto do passo. */
  t: string;
  /** Por que é assim. */
  pq: string;
  /** Quadros com a conta ou o rascunho. */
  v?: Visual[];
  /** Como conferir. */
  ok?: string;
  /** O erro que costuma acontecer aqui. */
  cuidado?: string;
};

export type Roteiros = Record<string, Passo[]>;

type Extra<K extends Visual["k"]> = Partial<Omit<Extract<Visual, { k: K }>, "k">>;

export const c = (e: string, leg?: string): Visual => ({ k: "conta", e, leg });
export const cad = (ini: string | number, ops: string, o: Extra<"cadeia"> = {}): Visual => ({ k: "cadeia", ini: String(ini), ops: ops.split(" "), ...o });
export const div = (n: number, d: number, q: string, r: string, o: Extra<"div"> = {}): Visual => ({ k: "div", n, d, q, r, ...o });
export const partes = (total: number, p: Parte[], o: Extra<"partes"> = {}): Visual => ({ k: "partes", total, p, ...o });
export const tira = (cel: string | string[], o: Extra<"tira"> = {}): Visual => ({ k: "tira", c: typeof cel === "string" ? cel.split(" ") : cel, ...o });
export const duelo = (ruim: [string, string], bom: [string, string], leg?: string): Visual => ({ k: "duelo", ruim, bom, leg });
export const lin = (l: [string, string][], leg?: string): Visual => ({ k: "linhas", l, leg });
