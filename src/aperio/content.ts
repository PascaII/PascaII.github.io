export const publications = [
  ['Neue Zürcher Zeitung', 'nzz.ch'],
  ['Tages-Anzeiger', 'tagesanzeiger.ch'],
  ['Finanz und Wirtschaft', 'fuw.ch'],
  ['Berner Zeitung', 'bernerzeitung.ch'],
  ['Basler Zeitung', 'bazonline.ch'],
  ['Handelszeitung / Bilanz', 'bilanz.ch'],
  ['Luzerner Zeitung', 'luzernerzeitung.ch'],
  ['Zuger Zeitung', 'zugerzeitung.ch'],
  ['St. Galler Tagblatt', 'tagblatt.ch'],
  ['Südostschweiz', 'suedostschweiz.ch'],
  ['Die Weltwoche', 'weltwoche.ch'],
  ['Le Temps', 'letemps.ch'],
  ['Blick', 'blick.ch'],
]

export const questions = [
  ['Can I use my library’s access?', 'Yes, if your library or university permits it. On a recognised network, Swissdox Essentials shows your institution’s name. A personal login takes priority.'],
  ['When does a document view count?', 'Each full-text fetch counts, including automatic loads. Searches don’t. Automatic loading is preselected. Choose Ask first during activation or later in Settings to decide before each search.'],
  ['What if the article is different?', 'Print editions can differ and matches can be wrong or missing. Choose Original in the popup to restore the page.'],
  ['Who sees what I read?', 'Only Swissdox receives the extension’s searches and document requests. Your article count stays on your device. It’s independent of Swissdox and the publishers.'],
  ['Which languages are available?', 'The Chrome extension speaks English, German, French and Italian. Articles stay in their original language.'],
  ['How do invitations work?', 'The beta is a free evaluation with no fixed end date. Testers will receive at least 14 days’ notice before it ends. Joining the waitlist doesn’t guarantee an invitation. Selected readers confirm their Google Account, accept the terms and consent to data use before receiving access to the private Chrome Web Store listing.'],
]

// Newest first. Shown next to the tip ask as proof of upkeep; keep it to recent, reader-visible changes.
export const updates: [date: string, site: string, change: string, kind: 'New' | 'Fixed' | 'Improved'][] = [
  ['2026-12-24', 'Blick', 'now supported', 'New'],
  ['2026-12-24', 'Aperio', 'Swissdox sign-in works again', 'Fixed'],
  ['2026-12-20', 'Aperio', 'experimental Android support with touch-friendly controls', 'New'],
  ['2026-12-20', 'Aperio', 'stray words and punctuation from multi-author bylines removed', 'Fixed'],
  ['2026-12-19', 'Aperio', 'a welcome tab guides new readers through setup', 'Improved'],
  ['2026-12-19', 'Neue Zürcher Zeitung', 'rolling news matches the update', 'Fixed'],
  ['2026-12-13', 'Neue Zürcher Zeitung', 'more article formats matched', 'Improved'],
  ['2026-12-13', 'St. Galler Tagblatt', 'now supported', 'New'],
  ['2026-12-13', 'Le Temps', 'now supported', 'New'],
  ['2026-12-13', 'Die Weltwoche', 'now supported', 'New'],
  ['2026-12-12', 'NZZ and CH Media', 'next article loads without a page reload', 'Fixed'],
  ['2026-12-11', 'Neue Zürcher Zeitung', 'new paywall detected', 'Fixed'],
]

export const topics = ['Feedback', 'Incorrect match', 'Suggest a publication', 'Institutional pilot', 'Privacy request', 'Technical support', 'Payments and refunds']
export const effectiveDate = '17 December 2026'

// Only public form IDs belong here. Disable intake in Formspree to pause submissions.
export const forms = {
  support: 'https://formspree.io/f/maejerep',
  beta: 'https://formspree.io/f/xjyrynyo',
}
