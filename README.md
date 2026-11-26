# Il Matitone · sito vetrina (anteprima)

Una pagina statica. Tutti i testi e i dati stanno in `app/content.ts`.

```bash
npm install
npm run dev -- --port 3117
```

- Anteprima protetta: `robots: noindex, nofollow`, etichetta "Anteprima" nel footer, nessun dominio del cliente.
- URL di anteprima: _da aggiungere dopo il deploy su Vercel_ (Root Directory: `04-sito`).
- PageSpeed mobile: _da misurare sull'URL di anteprima_ (obiettivo ≥ 90, LCP < 2,5 s).
