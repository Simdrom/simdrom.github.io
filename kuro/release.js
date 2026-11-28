// Points the download buttons at the latest setup and names its version.
// Without JavaScript, or if GitHub does not answer, they open the release page.
(async () => {
  try {
    const r = await fetch("https://api.github.com/repos/Simdrom/kuro/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) return;
    const rel = await r.json();
    const setup = (rel.assets || []).find((a) => /-setup\.exe$/i.test(a.name));
    const es = document.documentElement.lang === "es";
    const v = String(rel.tag_name || "").replace(/^v/, "");
    if (v) {
      for (const el of document.querySelectorAll(".js-version")) {
        el.textContent = es ? `Versión ${v}` : `Version ${v}`;
      }
    }
    if (setup) {
      for (const a of document.querySelectorAll(".js-setup")) a.href = setup.browser_download_url;
    }
  } catch {
    // Keep the links to the release page.
  }
})();
