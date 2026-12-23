import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  TriangleAlert,
} from "lucide-react";
import { projetos } from "@/conteudo/projetos";
import type { Ficha, Opiniao, ProjetoNaFicha, Texto } from "@/conteudo/tipos";

function externo(url: string) {
  return url.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

function Corrido({ texto }: { texto: Texto }) {
  if (typeof texto === "string") return texto;
  return texto.map((parte, i) =>
    typeof parte === "string" ? (
      parte
    ) : (
      <a
        className="ficha-link"
        key={i}
        href={parte.url}
        {...externo(parte.url)}
      >
        {parte.texto}
      </a>
    ),
  );
}

function Etiqueta({ de }: { de: Opiniao }) {
  return de.aConfirmar ? <span className="confirmar">a confirmar</span> : null;
}

function CartaoProjeto({
  item,
  largo,
}: {
  item: ProjetoNaFicha;
  largo: boolean;
}) {
  const projeto = projetos[item.projeto];
  const { travei, aprendi } = item;
  const classes = ["tool-card lab-projeto"];
  if (largo) classes.push("lab-largo");
  if (!travei && !aprendi) classes.push("lab-sem-licoes");
  return (
    <article className={classes.join(" ")}>
      <img
        src={projeto.imagem}
        width={1200}
        height={540}
        loading="lazy"
        alt={projeto.alt}
        style={{ objectPosition: projeto.foco }}
      />
      <div className="lab-texto">
        <h3>{projeto.nome}</h3>
        <span className="lab-feito">
          {projeto.ferramentas.map((f) => f.nome).join(" · ")}
        </span>
        <p>
          <Corrido texto={item.texto} />
        </p>
        <div className="lab-links">
          {projeto.links.map(({ texto, url }) => (
            <a
              key={url}
              href={url}
              aria-label={`${texto}: ${projeto.nome}`}
              {...externo(url)}
            >
              {texto}{" "}
              {url.startsWith("http") ? (
                <ArrowUpRight size={14} />
              ) : (
                <ArrowRight size={14} />
              )}
            </a>
          ))}
        </div>
      </div>
      {(travei || aprendi) && (
        <div className="lab-licoes">
          {travei && (
            <div>
              <h4>
                Onde travei <Etiqueta de={travei} />
              </h4>
              <p>
                <Corrido texto={travei.texto} />
              </p>
            </div>
          )}
          {aprendi && (
            <div>
              <h4>
                O que aprendi <Etiqueta de={aprendi} />
              </h4>
              <p>
                <Corrido texto={aprendi.texto} />
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function FichaConteudo({ ficha }: { ficha: Ficha }) {
  const { comparacao, laboratorio, passos } = ficha;
  const simples = laboratorio.projetos.filter(
    (p) => !p.travei && !p.aprendi,
  ).length;
  return (
    <>
      <section className="ficha-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="ficha-wrap">
          <a className="ficha-voltar" href="/#discoveries">
            <ArrowLeft size={15} /> Todas as ferramentas
          </a>
          <div className="ficha-topo">
            <div
              className={`tool-mark ${ficha.cor} ficha-mark`}
              aria-hidden="true"
            >
              {ficha.marca}
            </div>
            <div className="ficha-titulo">
              <span className="section-kicker">
                {ficha.categoria.toUpperCase()}
              </span>
              <h1>{ficha.nome}</h1>
              <p>{ficha.resumo}</p>
            </div>
            <div className="ficha-acoes">
              <span
                className={`status ${ficha.status === "Em uso" ? "status-active" : ""}`}
              >
                <span />
                {ficha.status}
              </span>
              <a
                className="ficha-botao"
                href={ficha.site}
                {...externo(ficha.site)}
              >
                Site oficial <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="ficha-wrap ficha-corpo">
        <section className="ficha-veredito">
          <h2>
            Meu veredito <Etiqueta de={ficha.veredito} />
          </h2>
          <p>
            <Corrido texto={ficha.veredito.texto} />
          </p>
        </section>

        <section className="ficha-lab">
          <span className="section-kicker">NO LABORATÓRIO</span>
          <h2 className="ficha-h2">{laboratorio.titulo}</h2>
          <div className="lab-grade">
            {laboratorio.projetos.map((item) => (
              <CartaoProjeto
                key={item.projeto}
                item={item}
                largo={Boolean(item.travei || item.aprendi) || simples === 1}
              />
            ))}
          </div>
        </section>

        {comparacao && (
          <section className="ficha-compara">
            <h2 className="ficha-h2">{comparacao.titulo}</h2>
            <p className="compara-intro">
              <Corrido texto={comparacao.introducao.texto} />{" "}
              <Etiqueta de={comparacao.introducao} />
            </p>
            <div className="compara-grade">
              {comparacao.lados.map((lado) => (
                <div key={lado.titulo}>
                  <h3>
                    {lado.titulo} <Etiqueta de={lado} />
                  </h3>
                  <p>
                    <Corrido texto={lado.texto} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="ficha-colunas">
          <section>
            <h2>
              <Check size={18} className="ok" /> Pontos fortes
            </h2>
            <ul>
              {ficha.pontosFortes.map((t, i) => (
                <li key={i}>
                  <Corrido texto={t} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>
              <TriangleAlert size={18} className="atencao" /> Atenção
            </h2>
            <ul>
              {ficha.atencao.map((t, i) => (
                <li key={i}>
                  <Corrido texto={t} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="ficha-passos">
          <span className="section-kicker">PASSO A PASSO</span>
          <h2 className="ficha-h2">{passos.titulo}</h2>
          <ol>
            {passos.itens.map((passo) => (
              <li key={passo.titulo}>
                <h3>{passo.titulo}</h3>
                <p>
                  <Corrido texto={passo.texto} />
                </p>
              </li>
            ))}
          </ol>
        </section>
        <p className="ficha-data">{ficha.rodape}</p>
      </div>
    </>
  );
}
