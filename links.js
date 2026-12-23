// Alle Kacheln der Startseite. Neue Zeile = neue Kachel.
// icon ist optional (Datei in icons/), ohne icon erscheint der Anfangsbuchstabe.
// Farben: blau, limette, gelb, rot, tuerkis, gruen, orange, grau
// Diese Datei ist oeffentlich: keine internen Adressen, Logins oder Kundenlinks eintragen.
window.GROUPS = [
  { title: "Tech", color: "blau", links: [
    { name: "Golem", url: "https://www.golem.de/", icon: "golem.png" },
    { name: "Heise", url: "https://www.heise.de/", icon: "heise.png" },
    { name: "Caschys Blog", url: "https://stadt-bremerhaven.de/", icon: "caschys-blog.png" },
    { name: "Tarnkappe", url: "https://tarnkappe.info/", icon: "tarnkappe.png" },
    { name: "t3n", url: "https://t3n.de/", icon: "t3n.png" },
    { name: "ComputerBase", url: "https://www.computerbase.de/", icon: "computerbase.png" },
    { name: "WinFuture", url: "https://winfuture.de/", icon: "winfuture.png" },
  ] },
  { title: "Software-Entwicklung", color: "limette", links: [
    { name: "heise Developer", url: "https://www.heise.de/developer", icon: "heise.png" },
    { name: "Hacker News", url: "https://news.ycombinator.com/", icon: "hacker-news.png" },
    { name: "GitHub Trending", url: "https://github.com/trending", icon: "github.png" },
    { name: "Python Insider", url: "https://blog.python.org/", icon: "python-insider.png" },
    { name: "Real Python", url: "https://realpython.com/", icon: "real-python.png" },
    { name: "This Week in Rust", url: "https://this-week-in-rust.org/", icon: "this-week-in-rust.png" },
    { name: "Rust Blog", url: "https://blog.rust-lang.org/", icon: "rust-blog.png" },
    { name: ".NET Blog", url: "https://devblogs.microsoft.com/dotnet/", icon: "dotnet-blog.png" },
  ] },
  { title: "Künstliche Intelligenz", color: "gelb", links: [
    { name: "The Decoder", url: "https://the-decoder.de/", icon: "the-decoder.png" },
    { name: "Claude", url: "https://claude.ai/", icon: "claude.png" },
    { name: "Anthropic News", url: "https://www.anthropic.com/news", icon: "anthropic-news.png" },
    { name: "Claude Code Docs", url: "https://code.claude.com/docs/en/overview", icon: "claude-code-docs.png" },
    { name: "Claude Code Changelog", url: "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md", icon: "github.png" },
    { name: "heise KI", url: "https://www.heise.de/thema/Kuenstliche-Intelligenz", icon: "heise.png" },
    { name: "Hugging Face", url: "https://huggingface.co/", icon: "hugging-face.png" },
    { name: "Simon Willison", url: "https://simonwillison.net/", icon: "simon-willison.png" },
  ] },
  { title: "Politik", color: "rot", links: [
    { name: "Spiegel", url: "https://www.spiegel.de/", icon: "spiegel.png" },
    { name: "Zeit", url: "https://www.zeit.de/", icon: "zeit.png" },
    { name: "Bild", url: "https://www.bild.de/", icon: "bild.png" },
    { name: "B.Z. Berlin", url: "https://www.bz-berlin.de/", icon: "bz-berlin.png" },
    { name: "Google Trends 4 Std.", url: "https://trends.google.com/trending?geo=DE&hl=de&hours=4", icon: "google-trends.png" },
    { name: "Google Trends 24 Std.", url: "https://trends.google.com/trending?geo=DE&hl=de&hours=24", icon: "google-trends.png" },
  ] },
  { title: "Finanzen", color: "tuerkis", links: [
    { name: "Wertpapier-Forum", url: "https://www.wertpapier-forum.de/", icon: "wertpapier-forum.png" },
    { name: "investing.com", url: "https://de.investing.com/" },
    { name: "TradingView", url: "https://de.tradingview.com/", icon: "tradingview.png" },
    { name: "OpenInsider", url: "http://openinsider.com/", icon: "openinsider.png" },
    { name: "Seeking Alpha", url: "https://seekingalpha.com/", icon: "seeking-alpha.png" },
  ] },
  { title: "Shopping", color: "gruen", links: [
    { name: "mydealz", url: "https://www.mydealz.de/", icon: "mydealz.png" },
    { name: "Amazon", url: "https://www.amazon.de/", icon: "amazon.png" },
    { name: "Kleinanzeigen", url: "https://www.kleinanzeigen.de/", icon: "kleinanzeigen.png" },
    { name: "eBay", url: "https://www.ebay.de/", icon: "ebay.png" },
    { name: "Bonavendi", url: "https://www.bonavendi.de/", icon: "bonavendi.png" },
    { name: "idealo", url: "https://www.idealo.de/", icon: "idealo.png" },
    { name: "Geizhals", url: "https://geizhals.de/", icon: "geizhals.png" },
  ] },
  { title: "Ich selbst", color: "orange", links: [
    { name: "GitHub", url: "https://github.com/michaelblaess", icon: "github.png" },
    { name: "michaelblaess.de", url: "https://michaelblaess.de/", icon: "michaelblaess-de.png" },
    { name: "happy-watches.de", url: "https://happy-watches.de/", icon: "happy-watches-de.svg" },
  ] },
];
