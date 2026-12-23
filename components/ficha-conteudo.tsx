import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  TriangleAlert,
} from "lucide-react";
import { projetos } from "@/conteudo/projetos";
import { textos } from "@/conteudo/textos";
import type {
  Ficha,
  Imagem,
  Opiniao,
  ProjetoNaFicha,
  Texto,
  Visual,
} from "@/conteudo/tipos";
import { inicio, type Idioma } from "@/lib/idiomas";
import { Logo } from "./logo";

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

// Só aparece na prévia, para a Dannia: não precisa de tradução
function Etiqueta({ de }: { de: Opiniao }) {
  return de.aConfirmar ? <span className="confirmar">a confirmar</span> : null;
}

/** Uma tela em moldura discreta de janela. */
function Janela({
  imagem,
  endereco,
  legenda,
  capa,
}: {
  imagem: Imagem;
  endereco?: string;
  legenda?: string;
  /** Na abertura: carrega logo e ocupa a coluna da direita. */
  capa?: boolean;
}) {
  return (
    <figure
      className={`janela ${capa ? "ficha-capa" : ""}`}
      style={{ maxWidth: capa ? undefined : imagem.largura }} // sem esticar
    >
      <div className="janela-moldura">
        <div className="janela-barra" aria-hidden="true">
          <span />
          <span />
          <span />
          {endereco && <em>{endereco}</em>}
        </div>
        <picture>
          {imagem.srcCelular && (
            <source media="(max-width: 560px)" srcSet={imagem.srcCelular} />
          )}
          <img
            src={imagem.src}
            alt={imagem.alt}
            width={imagem.largura}
            height={imagem.altura}
            loading={capa ? "eager" : "lazy"}
            fetchPriority={capa ? "high" : undefined}
          />
        </picture>
      </div>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

function VisualDaDescoberta({ visual }: { visual: Visual }) {
  if (visual.tipo === "codigo")
    return (
      <figure className="janela">
        <div className="janela-moldura">
          <div className="janela-barra">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <em>{visual.arquivo}</em>
          </div>
          {/* tabIndex: no celular o código rola de lado, também pelo teclado */}
          <pre tabIndex={0} role="region" aria-label={visual.arquivo}>
            <code>{visual.codigo}</code>
          </pre>
        </div>
      </figure>
    );
  if (visual.tipo === "caminho")
    return (
      <ol className="caminho">
        {visual.partes.map(({ titulo, texto }, i) => (
          <li key={i}>
            <strong>{titulo}</strong>
            <span>{texto}</span>
          </li>
        ))}
      </ol>
    );
  return (
    <div className="telas">
      {visual.telas.map((tela) => (
        <Janela key={tela.src} imagem={tela} legenda={tela.legenda} />
      ))}
    </div>
  );
}

function Descobertas({
  itens,
  idioma,
}: {
  idioma: Idioma;
  itens: NonNullable<ProjetoNaFicha["descobertas"]>;
}) {
  return (
    <div className="descobertas">
      <h2 className="ficha-h2 descobertas-titulo">
        {textos[idioma].ficha.descobri}
      </h2>
      {itens.map((d) => (
        <article
          key={d.titulo}
          className={d.visual ? "descoberta com-visual" : "descoberta"}
        >
          <div>
            <h3>{d.titulo}</h3>
            <p>
              <Corrido texto={d.texto} />
            </p>
          </div>
          {d.visual && <VisualDaDescoberta visual={d.visual} />}
        </article>
      ))}
    </div>
  );
}

function CartaoProjeto({
  item,
  largo,
  idioma,
}: {
  idioma: Idioma;
  item: ProjetoNaFicha;
  largo: boolean;
}) {
  const t = textos[idioma].ficha;
  const projeto = projetos[idioma][item.projeto];
  const { travei, aprendi } = item;
  const classes = ["tool-card lab-projeto"];
  if (largo) classes.push("lab-largo");
  if (!travei && !aprendi) classes.push("lab-sem-licoes");
  if (!projeto.imagem) classes.push("lab-sem-imagem");
  return (
    <article className={classes.join(" ")}>
      {projeto.imagem && (
        <img
          src={projeto.imagem}
          width={1200}
          height={540}
          loading="lazy"
          alt={projeto.alt ?? ""}
          style={{ objectPosition: projeto.foco }}
        />
      )}
      <div className="lab-texto">
        <h3>{projeto.nome}</h3>
        <span className="lab-feito">
          {projeto.ferramentas.map((f) => f.nome).join(" · ")}
        </span>
        <p>
          <Corrido texto={item.texto} />
        </p>
        {projeto.links.length > 0 && (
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
        )}
      </div>
      {(travei || aprendi) && (
        <div className="lab-licoes">
          {travei && (
            <div>
              <h4>
                {t.travei} <Etiqueta de={travei} />
              </h4>
              <p>
                <Corrido texto={travei.texto} />
              </p>
            </div>
          )}
          {aprendi && (
            <div>
              <h4>
                {t.aprendi} <Etiqueta de={aprendi} />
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

function Tela({ imagem }: { imagem: Imagem }) {
  return (
    <picture className="tela">
      {imagem.srcCelular && (
        <source media="(max-width: 560px)" srcSet={imagem.srcCelular} />
      )}
      <img
        src={imagem.src}
        width={imagem.largura}
        height={imagem.altura}
        loading="lazy"
        alt={imagem.alt}
        style={{ maxWidth: imagem.largura }} // nunca maior que o arquivo
      />
    </picture>
  );
}

function Passos({
  passos,
  guiado,
  idioma,
}: {
  idioma: Idioma;
  passos: Ficha["passos"];
  guiado?: boolean;
}) {
  const t = textos[idioma].ficha;
  return (
    <section className={`ficha-passos ${guiado ? "passos-guiados" : ""}`}>
      <span className="section-kicker">{t.passoAPasso}</span>
      <h2 className="ficha-h2">{passos.titulo}</h2>
      <ol>
        {passos.itens.map((passo) => (
          <li key={passo.titulo}>
            <div>
              <h3>{passo.titulo}</h3>
              <p>
                <Corrido texto={passo.texto} />
              </p>
              {passo.aparece && (
                <p className="passo-nota">
                  <strong>{t.aparece}</strong> <Corrido texto={passo.aparece} />
                </p>
              )}
              {passo.erroComum && (
                <p className="passo-nota passo-erro">
                  <strong>{t.erroComum}</strong>{" "}
                  <Corrido texto={passo.erroComum} />
                </p>
              )}
            </div>
            {(passo.imagem || passo.codigo) && (
              <figure>
                {passo.imagem && <Tela imagem={passo.imagem} />}
                {passo.codigo && (
                  <pre
                    tabIndex={0}
                    role="region"
                    aria-label={`${t.codigo}: ${passo.titulo}`}
                  >
                    <code>{passo.codigo}</code>
                  </pre>
                )}
                {passo.legenda && <figcaption>{passo.legenda}</figcaption>}
              </figure>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FichaConteudo({
  ficha,
  idioma,
}: {
  ficha: Ficha;
  idioma: Idioma;
}) {
  const t = textos[idioma].ficha;
  const { comparacao, laboratorio, materiais, oQueE, palavras, passos, pecas } =
    ficha;
  const guiado = passos.itens.some((p) => p.aparece || p.imagem || p.codigo);
  const simples = laboratorio.projetos.filter(
    (p) => !p.travei && !p.aprendi && !p.descobertas,
  ).length;
  return (
    <>
      <section className="ficha-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="ficha-wrap">
          <a className="ficha-voltar" href={`${inicio[idioma]}#discoveries`}>
            <ArrowLeft size={15} /> {t.todas}
          </a>
          <div className={`ficha-topo ${ficha.capa ? "com-capa" : ""}`}>
            <Logo cor={ficha.cor} marca={ficha.marca} className="ficha-mark" />
            <div className="ficha-titulo">
              <span className="section-kicker">
                {ficha.categoria.toUpperCase()}
              </span>
              <h1>{ficha.nome}</h1>
              <p>{ficha.resumo}</p>
            </div>
            <div className="ficha-acoes">
              <span
                className={`status ${ficha.status === "Em uso" ? "status-active" : ficha.status === "Testado" ? "status-tested" : "status-research"}`}
              >
                <span />
                {textos[idioma].status[ficha.status]}
              </span>
              <a
                className="ficha-botao"
                href={ficha.site}
                {...externo(ficha.site)}
              >
                {textos[idioma].siteOficial} <ArrowUpRight size={15} />
              </a>
            </div>
            {ficha.capa && <Janela {...ficha.capa} capa />}
          </div>
        </div>
      </section>

      <div className="ficha-wrap ficha-corpo">
        {oQueE && (
          <section className="ficha-bloco o-que-e">
            <span className="section-kicker">{t.emResumo}</span>
            <h2 className="ficha-h2">{t.oQueE}</h2>
            <p className="o-que-e-frase">
              <Corrido texto={oQueE.frase} />
            </p>
            <p className="bloco-intro">
              <Corrido texto={oQueE.comparacao} />
            </p>
            <div className="quando">
              <div>
                <h3>{t.usar}</h3>
                <ul>
                  {oQueE.usar.map((t, i) => (
                    <li key={i}>
                      <Corrido texto={t} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>{t.naoUsar}</h3>
                <ul>
                  {oQueE.naoUsar.map((t, i) => (
                    <li key={i}>
                      <Corrido texto={t} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section className="ficha-veredito">
          <h2>
            {t.veredito} <Etiqueta de={ficha.veredito} />
          </h2>
          <p>
            <Corrido texto={ficha.veredito.texto} />
          </p>
        </section>

        <section className="ficha-lab">
          <span className="section-kicker">{t.laboratorio}</span>
          <h2 className="ficha-h2">{laboratorio.titulo}</h2>
          <div className="lab-grade">
            {laboratorio.projetos.map((item) => (
              <CartaoProjeto
                idioma={idioma}
                key={item.projeto}
                item={item}
                largo={
                  Boolean(item.travei || item.aprendi || item.descobertas) ||
                  simples === 1
                }
              />
            ))}
          </div>
          {laboratorio.projetos.map(
            ({ projeto, descobertas }) =>
              descobertas && (
                <Descobertas
                  key={projeto}
                  idioma={idioma}
                  itens={descobertas}
                />
              ),
          )}
        </section>

        {palavras && (
          <section className="ficha-bloco">
            <span className="section-kicker">{t.vocabulario}</span>
            <h2 className="ficha-h2">{t.palavras}</h2>
            <dl className="palavras">
              {palavras.map(({ termo, texto }) => (
                <div key={termo}>
                  <dt>{termo}</dt>
                  <dd>
                    <Corrido texto={texto} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {pecas && (
          <section className="ficha-bloco">
            <h2 className="ficha-h2">{pecas.titulo}</h2>
            <p className="bloco-intro">
              <Corrido texto={pecas.introducao} />
            </p>
            <div className={pecas.imagem ? "pecas pecas-com-tela" : "pecas"}>
              {pecas.imagem && <Tela imagem={pecas.imagem} />}
              <dl>
                {pecas.itens.map((peca) => (
                  <div key={peca.titulo}>
                    <dt>
                      {peca.titulo}
                      {peca.euUso && <span className="eu-uso">{t.euUso}</span>}
                    </dt>
                    <dd>
                      <Corrido texto={peca.texto} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {guiado && <Passos idioma={idioma} passos={passos} guiado />}

        {comparacao && (
          <section className="ficha-compara">
            <span className="section-kicker">{t.ladoALado}</span>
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
              <Check size={18} className="ok" /> {t.pontosFortes}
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
              <TriangleAlert size={18} className="atencao" /> {t.atencao}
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

        {!guiado && <Passos idioma={idioma} passos={passos} />}

        {materiais && (
          <section className="ficha-bloco">
            <span className="section-kicker">{t.irAlem}</span>
            <h2 className="ficha-h2">{t.continuar}</h2>
            <ul className="materiais">
              {materiais.map(({ texto, url, nota }) => (
                <li key={url}>
                  <a href={url} {...externo(url)}>
                    {texto} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <p>{nota}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="ficha-data">{ficha.rodape}</p>
      </div>
    </>
  );
}
