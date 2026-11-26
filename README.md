# Il Matitone · sito vetrina (anteprima)

Una pagina statica. Tutti i testi e i dati stanno in `app/content.ts`.

```bash
npm install
npm run dev -- --port 3117
```

- Anteprima protetta: `robots: noindex, nofollow`, etichetta "Anteprima" nel footer, nessun dominio del cliente.
- URL di anteprima: https://il-matitone.vercel.app (Vercel, team alpwise, progetto `il-matitone`).
- Repo pubblico: https://github.com/alpwisestudio/il-matitone, contiene solo questa cartella. Ricerca, audit e brief restano in locale; per pubblicare: `git subtree split --prefix=04-sito -b site && git push origin site:main` dalla cartella `il-matitone/`.
- Lighthouse mobile (26/11/2026): accessibilità 100, best practice 100, SEO 63 solo per il `noindex` voluto.
- Prestazioni: _da misurare su PageSpeed_ (quota API esaurita il 26/11; obiettivo ≥ 90, LCP < 2,5 s).
