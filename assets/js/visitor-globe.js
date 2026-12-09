(async function () {
  const widget = document.querySelector("#visitor-map");
  if (!widget) return;

  const globe = widget.querySelector("[data-s4uid]");
  const total = widget.querySelector("[data-globe-total]");
  const top = widget.querySelector("[data-globe-top]");
  const format = new Intl.NumberFormat("en");
  const statsUrl = new URL("https://www.stats4u.net/");
  statsUrl.search = new URLSearchParams({ action: "globedata", s4uid: globe.dataset.s4uid });

  try {
    const response = await fetch(statsUrl, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) return;

    const stats = await response.json();
    if (Number.isSafeInteger(stats.t) && stats.t >= 0) total.textContent = format.format(stats.t);

    const countries = Object.entries(stats.c || {})
      .filter(([code, counts]) => /^[A-Z]{2}$/.test(code) && Array.isArray(counts) && Number.isSafeInteger(counts[0]) && counts[0] > 0)
      .sort((a, b) => b[1][0] - a[1][0]);
    if (!countries.length) return;

    const [code, [count]] = countries[0];
    const name = Intl.DisplayNames ? new Intl.DisplayNames(["en"], { type: "region" }).of(code) : code;
    top.textContent = `Most visits · ${name} (${format.format(count)})`;
    top.hidden = false;
  } catch {
    // The globe and its statistics link remain usable if the summary request fails.
  }
})();
