# pascaii.github.io

My personal site, live at [pascaii.github.io](https://pascaii.github.io). Built with
[Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

```bash
npm ci
npm run dev                                   # http://localhost:4321
GITHUB_TOKEN=$(gh auth token) npm run build   # the token is only for the contribution graph
```

Content lives in `src/data.ts`.

## Aperio

The four English pages under `/aperio/` build from this checkout alone. Update
`src/aperio/content.ts` when supported sites, UI behaviour or the public Formspree
IDs change. Keep the downloadable evaluation licence in sync with the copy bundled
in any private beta release.

The waitlist and support forms submit to live Formspree endpoints even on
localhost. Intercept requests in tests. Pause intake in Formspree and remove
the affected form from the site if closing it for an extended period.
Form IDs are public. Never put mailbox addresses or API keys here.

Delete submissions in Formspree within 14 days. Clear email copies within 30 days
of rejection, withdrawal, end of participation or enquiry closure as applicable.
These are manual tasks. Invitations require separate integration clearance, Store
approval and acceptance of the evaluation licence.

The newspaper demonstration uses the rendered markup of Aperio’s version
switch and article attribution with a fictional story and local interactions.
Refresh the markup alongside UI changes without importing the private extension.

The publication links use publisher-supplied SVG mastheads. The four Tamedia
files come from their print media pages for [Tages-Anzeiger](https://advertising.tamedia.ch/brands/tages-anzeiger-print),
[Finanz und Wirtschaft](https://advertising.tamedia.ch/brands/finanz-und-wirtschaft-print),
[Berner Zeitung](https://advertising.tamedia.ch/brands/berner-zeitung-print) and
[Basler Zeitung](https://advertising.tamedia.ch/brands/basler-zeitung-print).
Their view boxes omit excess whitespace. The other marks come from the headers of
[NZZ](https://www.nzz.ch/), [Handelszeitung](https://www.handelszeitung.ch/),
[Bilanz](https://www.bilanz.ch/), [Luzerner Zeitung](https://www.luzernerzeitung.ch/),
[Zuger Zeitung](https://www.zugerzeitung.ch/), [St. Galler Tagblatt](https://www.tagblatt.ch/), [Südostschweiz](https://www.suedostschweiz.ch/),
[Die Weltwoche](https://weltwoche.ch/) (its header SVG, inlined fills, Illustrator metadata removed)
and [Le Temps](https://www.letemps.ch/) (its inline header SVG, title and ARIA attributes removed).
The marks belong to their respective publishers.
