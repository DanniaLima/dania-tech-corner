import { Email, Fora } from "./pagina";

const novaAba = "opens in a new tab";

// Tradução de pt.tsx. Mudou lá? Mudar aqui também.
export function Politica() {
  return (
    <>
      <p className="privacidade-resumo">
        This policy explains what data this site processes and why, under
        Article 13 of Regulation (EU) 2016/679 (GDPR). In short: the site has no
        sign-up, contact form or ads, and it doesn’t use cookies. It counts
        visits without building a profile of you, and it saves in your browser
        the theme you chose and whether you have already read the cookie notice.
      </p>

      <h2>1. Who is responsible</h2>
      <p>
        The data controller is Dannia Lima (Amisterdania de O. Lima), junior web
        developer. This is a personal site. Contact: <Email />
      </p>

      <h2>2. Visit counts</h2>
      <p>
        I use Vercel Web Analytics to know how many visits the site gets and
        which pages are opened most.
      </p>
      <ul>
        <li>
          <strong>Data processed:</strong> page opened, date and time, the site
          you came from, approximate location (country, region and city), type
          of device, operating system and browser.
        </li>
        <li>
          <strong>How it works:</strong> instead of cookies, Vercel recognizes
          the visit using a code created from the request and discards it after
          24 hours. In my dashboard I only see totals.
        </li>
        <li>
          <strong>Legal basis:</strong> legitimate interest in understanding how
          the site is used in order to improve it (Article 6(1)(f) GDPR).
        </li>
      </ul>

      <h2>3. Catalog search</h2>
      <p>
        The search happens in your browser. What you type appears in the page
        address, so the list stays the same when you open a tool page and come
        back. If the page is loaded again with that address, it reaches the
        server, like any other address. Before counting the visit, the site
        removes the search from the address. Even so, avoid typing personal data
        there.
      </p>

      <h2>4. Hosting and who receives the data</h2>
      <p>
        The site is hosted by Vercel Inc. (USA), which also counts the visits.
        Like any hosting service, it may log technical access data, such as the
        IP address. For the data of people who visit this site, Vercel acts as a
        data processor.
      </p>
      <p>
        Because Vercel is based in the United States, data may be transferred
        outside the European Economic Area. Vercel states that it adheres to the
        EU-U.S. Data Privacy Framework and uses standard contractual clauses
        when the law requires them. More information:{" "}
        <Fora aviso={novaAba} href="https://vercel.com/legal/privacy-notice">
          Vercel’s privacy notice
        </Fora>
        .
      </p>
      <p>
        I don’t sell your data. The site links to the tools, to GitHub and to
        other sites of mine: once you open them, their own policies apply.
      </p>

      <h2>5. If you write to me</h2>
      <p>
        I use your email address and your message only to reply, based on my
        legitimate interest in answering people who write to me (Article 6(1)(f)
        GDPR). I keep the conversation only for as long as that takes, or delete
        it sooner if you ask. My address is a Gmail one, so the message also
        goes through Google.
      </p>

      <h2>6. Cookies and local storage</h2>
      <p>
        The site doesn’t set cookies, doesn’t use advertising tools and doesn’t
        load fonts from external services. It saves only two things in your
        browser (LocalStorage):
      </p>
      <ul>
        <li>the theme: light, dark or the system’s;</li>
        <li>the fact that you have already read the cookie notice.</li>
      </ul>
      <p>
        This is technical data. It stays on your device and doesn’t require
        consent. You can delete it in your browser settings.
      </p>

      <h2>7. Your rights</h2>
      <p>
        At any time you can request access, rectification, erasure, restriction
        of processing and data portability, and object to the processing
        (Articles 15 to 22 GDPR), by writing to <Email />. I reply within one
        month. In the visit statistics, I can’t tell which data belongs to which
        person.
      </p>
      <p>
        If you think the processing breaks the law, you can lodge a complaint
        with the Italian data protection authority (Garante):{" "}
        <Fora aviso={novaAba} href="https://www.garanteprivacy.it">
          www.garanteprivacy.it
        </Fora>
        .
      </p>

      <h2>8. Changes</h2>
      <p>
        I update this policy when something changes on the site, for example if
        I add a form or affiliate links. The date at the top shows the latest
        update.
      </p>
    </>
  );
}
