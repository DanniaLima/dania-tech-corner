import type { Metadata } from "next";
import { FichaPagina } from "@/components/ficha-pagina";
import "@/components/ficha.css";
import "./privacidade.css";

const title = "Política de privacidade | Dannia Tech Corner";
const description =
  "Quais dados o Dannia Tech Corner trata e por quê: contagem de visitas sem cookies, tema guardado no navegador e hospedagem.";
const images = ["/opengraph-image.png"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacidade" },
  openGraph: {
    title,
    description,
    images,
    url: "/privacidade",
    siteName: "Dannia Tech Corner",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images },
};

const EMAIL = "limary.privacy@gmail.com"; // o mesmo da política do portfólio

function Fora({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="ficha-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

function Email() {
  return (
    <a className="ficha-link" href={`mailto:${EMAIL}`}>
      {EMAIL}
    </a>
  );
}

// Mudou algo no site que envolva dados? Atualizar o texto e a data antes.
export default function Page() {
  return (
    <FichaPagina secao={null}>
      <section className="ficha-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="ficha-wrap privacidade-topo">
          <span className="section-kicker">SEUS DADOS</span>
          <h1>Política de privacidade</h1>
          <p>Atualizada em 23 de dezembro de 2026</p>
        </div>
      </section>

      <div className="ficha-wrap privacidade">
        <p className="privacidade-resumo">
          Esta política explica quais dados este site trata e por quê, conforme
          o art. 13 do Regulamento (UE) 2016/679 (GDPR). Em resumo: o site não
          tem cadastro, formulário de contato nem anúncios, e não usa cookies.
          Ele conta as visitas sem criar um perfil seu e guarda no navegador o
          tema que você escolheu e se você já leu o aviso de cookies.
        </p>

        <h2>1. Quem é responsável</h2>
        <p>
          Dannia Lima (Amisterdania de O. Lima), desenvolvedora web júnior. Este
          é um site pessoal. Contato: <Email />
        </p>

        <h2>2. Contagem de visitas</h2>
        <p>
          Uso o Vercel Web Analytics para saber quantas visitas o site recebe e
          quais páginas são mais abertas.
        </p>
        <ul>
          <li>
            <strong>Dados tratados:</strong> página aberta, data e hora, site de
            onde você veio, localização aproximada (país, região e cidade), tipo
            de aparelho, sistema e navegador.
          </li>
          <li>
            <strong>Como funciona:</strong> em vez de cookies, o Vercel
            reconhece a visita por um código criado a partir do acesso e o
            descarta depois de 24 horas. No meu painel, vejo só os totais.
          </li>
          <li>
            <strong>Base legal:</strong> interesse legítimo em entender como o
            site é usado para melhorá-lo (art. 6.1.f do GDPR).
          </li>
        </ul>

        <h2>3. Busca no catálogo</h2>
        <p>
          A busca acontece no seu navegador. O que você escreve aparece no
          endereço da página, para a lista continuar igual quando você abre uma
          ficha e volta. Se a página for carregada de novo com esse endereço,
          ele chega ao servidor, como qualquer outro. Antes de contar a visita,
          o site tira a busca do endereço. Mesmo assim, evite escrever dados
          pessoais ali.
        </p>

        <h2>4. Hospedagem e destinatários dos dados</h2>
        <p>
          O site é hospedado pela Vercel Inc. (EUA), que também faz a contagem
          de visitas. Como qualquer serviço de hospedagem, ela pode registrar
          dados técnicos de acesso, como o endereço IP. Para os dados de quem
          visita este site, a Vercel atua como operadora (processadora) do
          tratamento.
        </p>
        <p>
          Como a Vercel fica nos Estados Unidos, os dados podem ser transferidos
          para fora do Espaço Econômico Europeu. Ela declara aderir ao EU-U.S.
          Data Privacy Framework e usar cláusulas contratuais padrão quando a
          lei exige. Mais informações:
          <Fora href="https://vercel.com/legal/privacy-notice">
            aviso de privacidade da Vercel
          </Fora>
          .
        </p>
        <p>
          Não vendo seus dados. O site tem links para as ferramentas, para o
          GitHub e para outros sites meus: depois de abri-los, valem as
          políticas deles.
        </p>

        <h2>5. Se você me escrever</h2>
        <p>
          Uso seu e-mail e a sua mensagem só para responder, com base no
          interesse legítimo em responder a quem me escreve (art. 6.1.f do
          GDPR). Guardo a conversa apenas pelo tempo necessário para isso, ou
          apago antes, se você pedir. O meu endereço é do Gmail, então a
          mensagem também passa pelo Google.
        </p>

        <h2>6. Cookies e armazenamento local</h2>
        <p>
          O site não define cookies, não usa ferramentas de publicidade e não
          carrega fontes de serviços externos. Ele guarda no seu navegador
          (LocalStorage) apenas duas informações:{" "}
        </p>
        <ul>
          <li>o tema: claro, escuro ou o do sistema;</li>
          <li>o fato de você já ter lido o aviso de cookies.</li>
        </ul>
        <p>
          São dados técnicos, ficam no seu dispositivo e não exigem
          consentimento. Você pode apagá-los pelas configurações do navegador.
        </p>

        <h2>7. Seus direitos</h2>
        <p>
          Você pode pedir a qualquer momento acesso, retificação, exclusão,
          limitação, oposição ao tratamento e portabilidade dos dados (arts. 15
          a 22 do GDPR), escrevendo para <Email />. Respondo em até um mês. Nas
          estatísticas de visita, não consigo saber quais dados são de cada
          pessoa.
        </p>
        <p>
          Se achar que o tratamento viola a lei, você pode reclamar à autoridade
          italiana de proteção de dados (Garante):{" "}
          <Fora href="https://www.garanteprivacy.it">
            www.garanteprivacy.it
          </Fora>
          .
        </p>

        <h2>8. Alterações</h2>
        <p>
          Atualizo esta política quando algo muda no site, por exemplo se eu
          adicionar um formulário ou links de indicação. A data no topo mostra a
          última atualização.
        </p>
      </div>
    </FichaPagina>
  );
}
