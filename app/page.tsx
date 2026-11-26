import Image from "next/image";
import { Logo, PencilVertical } from "./logo";
import { counterServices, gallery, hours, prints, reviews, schoolSteps, shop } from "./content";

function WhatsAppButton({ href = shop.whatsappHref, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-wa px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-wa-hover ${className}`}
    >
      {children}
      <span aria-hidden="true" className="stripes absolute inset-x-0 bottom-0 h-1 translate-y-full transition-transform group-hover:translate-y-0" />
    </a>
  );
}

// Ritardo dell'animazione in ms, letto dal CSS come --d
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function SectionLabel({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <p data-reveal className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
      <span
        aria-hidden="true"
        data-reveal="draw"
        className="h-1.5 w-8 rounded-full"
        style={{ background: color, "--d": "250ms" } as React.CSSProperties}
      />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/95 backdrop-blur">
        {/* Tre colonne: logo e bottone ai lati con lo stesso spazio, menu al centro esatto */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          <a href="#inizio" aria-label="Il Matitone, torna all'inizio" className="justify-self-start">
            <Logo />
          </a>
          <nav aria-label="Sezioni" className="hidden items-center gap-6 text-[15px] text-muted md:flex">
            <a className="hover:text-ink" href="#scuola">Scuola</a>
            <a className="hover:text-ink" href="#cosa-trovi">Cosa trovi</a>
            <a className="hover:text-ink" href="#stampe">Stampe</a>
            <a className="hover:text-ink" href="#vieni">Orari</a>
          </nav>
          <a
            href={shop.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 justify-self-end rounded-full md:col-start-3 bg-wa px-4 py-2 text-sm font-semibold text-white hover:bg-wa-hover"
          >
            WhatsApp
          </a>
        </div>
        <div aria-hidden="true" className="stripes anim-draw-x h-1" />
      </header>

      <main id="inizio">
        {/* HERO */}
        <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-8 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12 md:pt-16 md:pb-20">
          <div>
            <p className="anim-rise text-[15px] text-muted">
              Cartoleria in {shop.address}, Gallarate
            </p>
            <h1 style={d(90)} className="anim-rise mt-3 font-display text-[2.35rem] leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-6xl">
              Porti l&rsquo;elenco della maestra. <span className="text-teal-ink">Al resto pensa Daniela.</span>
            </h1>
            <p style={d(180)} className="anim-rise mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Libri di scuola prenotati, materiale pronto da ritirare, idee regalo che non trovi altrove e stampe su misura per le tue feste.
            </p>
            <div style={d(270)} className="anim-rise mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton>Scrivici su WhatsApp</WhatsAppButton>
              <a
                href={shop.phoneHref}
                className="inline-flex items-center justify-center rounded-full border-2 border-ink/80 px-6 py-3 text-base font-semibold hover:bg-ink hover:text-paper"
              >
                Chiama {shop.phone}
              </a>
            </div>
            <a
              href={shop.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={d(360)}
              className="anim-rise mt-6 inline-flex items-center gap-2 text-[15px] text-muted underline-offset-4 hover:underline"
            >
              <span className="font-semibold text-ink">{shop.rating} su Google</span>
              <span aria-hidden="true">·</span>
              {shop.reviewCount} recensioni
            </a>
          </div>

          <figure style={d(150)} className="anim-rise group relative">
            <PencilVertical className="absolute -left-2.5 top-10 bottom-0.5 z-10 w-5 md:-left-3.5 md:w-7" />
            <Image
              src="/foto/vetrina.webp"
              alt="La vetrina del Matitone in via Postcastello 8: due ingressi in pietra chiara, dentro scaffali pieni di colore sotto un soffitto a doghe di legno"
              width={1050}
              height={1400}
              priority
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5] w-full rounded-2xl object-cover md:aspect-[3/4]"
            />
            <figcaption className="mt-2 pl-6 text-sm text-muted md:pl-7">La vetrina, a due passi dalla stazione.</figcaption>
          </figure>
        </section>

        {/* SCUOLA */}
        <section id="scuola" className="border-y border-line bg-paper-2">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <SectionLabel color="var(--c-teal)">Scuola</SectionLabel>
            <h2 data-reveal style={d(80)} className="mt-4 max-w-3xl font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl md:text-5xl">
              Libri e corredo, pronti da ritirare.
            </h2>
            <p data-reveal style={d(160)} className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Il servizio che i genitori ci lodano di più: niente giri per tre negozi, niente pezzi dimenticati.
            </p>

            <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
              {schoolSteps.map((step, i) => (
                <li key={step.title} data-reveal style={d(i * 140)} className="relative pt-5">
                  <span
                    aria-hidden="true"
                    data-reveal="draw"
                    style={d(i * 140 + 200)}
                    className="absolute inset-x-0 top-0 h-0.5 bg-teal"
                  />
                  <span className="font-display text-4xl text-teal-ink">{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <blockquote data-reveal className="max-w-2xl">
                <p className="font-display text-xl leading-snug sm:text-2xl">
                  &ldquo;{reviews[1].text}&rdquo;
                </p>
                <footer className="mt-3 text-[15px] text-muted">
                  {reviews[1].author}, recensione su Google
                </footer>
              </blockquote>
              <WhatsAppButton href={shop.whatsappSchoolHref}>Manda l&rsquo;elenco su WhatsApp</WhatsAppButton>
            </div>
          </div>
        </section>

        {/* COSA TROVI */}
        <section id="cosa-trovi" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <SectionLabel color="var(--c-pink)">Cosa trovi</SectionLabel>
          <div className="mt-4 grid gap-4 md:grid-cols-2 md:items-end">
            <h2 data-reveal style={d(80)} className="font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl md:text-5xl">
              Un angolo pieno di colore, creatività e sorprese.
            </h2>
            <p data-reveal style={d(160)} className="text-lg leading-relaxed text-muted md:pb-2">
              Dalla matita per la prima elementare al regalo per chi ha già tutto. Gli ultimi arrivi li vedi prima su{" "}
              <a href={shop.instagramHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-ink underline underline-offset-4">
                Instagram
              </a>
              .
            </p>
          </div>

          <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {gallery.map((g, i) => (
              <li key={g.src} data-reveal="photo" style={d((i % 3) * 120)} className="break-inside-avoid">
                <figure>
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={g.w}
                    height={g.h}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="paper-lift w-full rounded-xl"
                  />
                  <figcaption className="mt-2 flex items-start gap-2 text-[15px] leading-snug">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-5 shrink-0 rounded-full" style={{ background: g.accent }} />
                    {g.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        {/* STAMPE */}
        <section id="stampe" className="border-y border-line bg-paper-2">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-14 md:py-24">
            <div data-reveal="photo" className="grid grid-cols-2 gap-3 self-start">
              <Image
                src="/foto/partecipazione-comunione.webp"
                alt="Partecipazione per la Prima Comunione di Carolina con fiori ad acquerello, accanto a una busta bordeaux"
                width={1050}
                height={1400}
                sizes="(min-width: 768px) 22vw, 50vw"
                className="paper-lift aspect-[3/4] w-full rounded-xl object-cover"
              />
              <Image
                src="/foto/stampe-nascita.webp"
                alt="Bigliettini e chiudipacco personalizzati per una nascita, su buste rosa, blu e verde salvia"
                width={1050}
                height={1400}
                sizes="(min-width: 768px) 22vw, 50vw"
                className="paper-lift mt-8 aspect-[3/4] w-full rounded-xl object-cover"
              />
            </div>
            <div>
              <SectionLabel color="var(--c-violet)">Stampe su misura</SectionLabel>
              <h2 data-reveal style={d(80)} className="mt-4 font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
                Una nascita, una comunione, una festa: la carta giusta per dirlo.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Scegli lo stile, mandaci nomi e date: prepariamo noi inviti e bigliettini coordinati.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {prints.map((p, i) => (
                  <li key={p} data-reveal style={d(i * 70)} className="rounded-full border border-violet/50 bg-paper px-4 py-1.5 text-[15px] text-violet-ink">
                    {p}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-xl font-semibold">E al banco, quando ti serve subito</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {counterServices.map((s) => (
                  <li key={s} className="py-2.5 text-[17px]">{s}</li>
                ))}
              </ul>
              <WhatsAppButton className="mt-8">Chiedi un preventivo</WhatsAppButton>
            </div>
          </div>
        </section>

        {/* RECENSIONI */}
        <section aria-labelledby="recensioni" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <SectionLabel color="var(--c-green)">Dicono di noi</SectionLabel>
          <h2 id="recensioni" data-reveal style={d(80)} className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {shop.rating} su Google, da {shop.reviewCount} clienti.
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
            <blockquote data-reveal className="border-l-4 pl-5" style={{ borderColor: reviews[0].accent }}>
              <p className="font-display text-2xl leading-snug sm:text-3xl">&ldquo;{reviews[0].text}&rdquo;</p>
              <footer className="mt-4 text-[15px] text-muted">{reviews[0].author}, recensione su Google</footer>
            </blockquote>
            <blockquote data-reveal className="self-end border-l-4 pl-5" style={{ borderColor: reviews[2].accent, "--d": "180ms" } as React.CSSProperties}>
              <p className="text-lg leading-relaxed">&ldquo;{reviews[2].text}&rdquo;</p>
              <footer className="mt-3 text-[15px] text-muted">{reviews[2].author}, recensione su Google</footer>
            </blockquote>
          </div>
          <a
            href={shop.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block font-semibold text-teal-ink underline underline-offset-4"
          >
            Leggi tutte le recensioni su Google
          </a>
        </section>

        {/* CHI SIAMO */}
        <section className="bg-ink text-paper">
          <div aria-hidden="true" data-reveal="draw" className="stripes h-1.5" />
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-14 md:py-20">
            <Image
              src="/foto/quaderni.webp"
              alt="Gli scaffali di legno del negozio con quaderni colorati impilati"
              width={600}
              height={800}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-[3/4]"
            />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-paper/70">Prima Tecnolibro&amp;oltre</p>
              <h2 data-reveal style={d(80)} className="mt-4 font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl">
                Siamo sempre noi, con qualche novità.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/85">
                Se ci conoscevi come Tecnolibro&amp;oltre, sei nel posto giusto: dal 2022 ci chiamiamo Il Matitone. Stesso negozio in via Postcastello, stesso numero di telefono.
              </p>
            </div>
          </div>
        </section>

        {/* VIENI A TROVARCI */}
        <section id="vieni" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <SectionLabel color="var(--c-orange)">Vieni a trovarci</SectionLabel>
          <h2 data-reveal style={d(80)} className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {shop.address}, Gallarate.
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <h3 className="text-xl font-semibold">Orari</h3>
              <table className="mt-3 w-full text-[17px]">
                <tbody className="divide-y divide-line border-y border-line">
                  {hours.map((h) => (
                    <tr key={h.day}>
                      <th scope="row" className="py-2.5 pr-4 text-left font-normal">{h.day}</th>
                      <td className={`py-2.5 text-right tabular-nums ${h.time === "Chiuso" ? "text-muted" : ""}`}>{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3 className="mt-10 text-xl font-semibold">Contatti</h3>
              <ul className="mt-3 space-y-2 text-[17px]">
                <li>
                  WhatsApp{" "}
                  <a href={shop.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-ink underline underline-offset-4">
                    {shop.whatsapp}
                  </a>
                </li>
                <li>
                  Telefono{" "}
                  <a href={shop.phoneHref} className="font-semibold text-teal-ink underline underline-offset-4">
                    {shop.phone}
                  </a>
                </li>
                <li>
                  Email{" "}
                  <a href={`mailto:${shop.email}`} className="font-semibold text-teal-ink underline underline-offset-4">
                    {shop.email}
                  </a>
                </li>
                <li>
                  Instagram{" "}
                  <a href={shop.instagramHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-ink underline underline-offset-4">
                    @{shop.instagram}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="overflow-hidden rounded-xl border border-line">
                <iframe
                  title="Mappa: Il Matitone, via Postcastello 8, Gallarate"
                  src={shop.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full"
                />
              </div>
              <p className="mt-3 text-[15px] text-muted">
                {shop.address}, {shop.city}. A piedi dalla stazione FS di Gallarate.
              </p>
              <a
                href={shop.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-full border-2 border-ink/80 px-6 py-3 text-base font-semibold hover:bg-ink hover:text-paper"
              >
                Apri in Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper-2">
        <div aria-hidden="true" data-reveal="draw" className="stripes h-1" />
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span className="font-semibold text-ink">Il Matitone</span> · {shop.address}, {shop.city}
          </p>
          <p>
            <span className="rounded bg-ink px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-paper">Anteprima</span>{" "}
            Proposta di sito realizzata da{" "}
            <a href="https://alpwise.studio" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Alpwise Studio
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
