import { Capa, IndicePapel } from "./Capa";
import { P1 } from "./partes/P1";
import { P2 } from "./partes/P2";
import { P3 } from "./partes/P3";
import { P4 } from "./partes/P4";
import { P5 } from "./partes/P5";
import { P6 } from "./partes/P6";
import { P7 } from "./partes/P7";
import { P8 } from "./partes/P8";

export function Documento() {
  return (
    <div className="doc">
      <Capa />
      <IndicePapel />
      <P1 />
      <P2 />
      <P3 />
      <P4 />
      <P5 />
      <P6 />
      <P7 />
      <P8 />
    </div>
  );
}
