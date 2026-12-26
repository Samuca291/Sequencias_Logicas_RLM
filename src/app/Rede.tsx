import { Component, type ReactNode } from "react";

/** Se um pedaço da página quebrar, a pessoa vê o que fazer em vez de uma tela branca. As respostas já estão guardadas. */
export class Rede extends Component<{ children: ReactNode }, { quebrou: boolean }> {
  state = { quebrou: false };
  static getDerivedStateFromError() {
    return { quebrou: true };
  }
  componentDidCatch(erro: unknown) {
    console.error(erro);
  }
  render() {
    if (!this.state.quebrou) return this.props.children;
    return (
      <div role="alert" className="mx-auto max-w-[34rem] px-5 py-16">
        <h1 className="font-titulo text-[1.8rem] leading-tight font-extrabold">Esta página não abriu direito</h1>
        <p className="mt-3">Suas respostas e anotações continuam guardadas. Recarregue; se acontecer de novo no mesmo lugar, volte ao início e siga por outra seção.</p>
        <p className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="min-h-11 cursor-pointer bg-tinta px-5 font-titulo font-bold text-papel" onClick={() => location.reload()}>
            Recarregar
          </button>
          <button
            type="button"
            className="min-h-11 cursor-pointer border-2 border-tinta px-5 font-titulo font-bold"
            onClick={() => {
              location.hash = "";
              location.reload();
            }}
          >
            Voltar ao início
          </button>
        </p>
      </div>
    );
  }
}
