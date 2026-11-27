(function () {
  const form = document.getElementById("check-form");
  const results = document.getElementById("results");
  if (!form || !results || !window.EB_QUESTIONS) return;

  const questions = window.EB_QUESTIONS;
  const box = document.getElementById("questions");

  questions.forEach((q, i) => {
    const n = String(i + 1).padStart(2, "0");
    const el = document.createElement("fieldset");
    el.className = "q";
    el.id = "q-" + q.id;
    const na = q.na
      ? `<label><input type="radio" name="${q.id}" value="na"> ${q.naLabel}</label>`
      : "";
    el.innerHTML = `
      <legend class="q-head"><span class="q-num">${n}</span><span class="visually-hidden">Question ${i + 1}</span></legend>
      <p>${q.text}</p>
      <div class="choices">
        <label><input type="radio" name="${q.id}" value="yes"> Yes</label>
        <label><input type="radio" name="${q.id}" value="no"> No</label>
        ${na}
      </div>
      <p class="cite">${q.cite}</p>`;
    box.appendChild(el);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const missing = questions.filter((q) => !data.get(q.id));
    if (missing.length) {
      const first = document.getElementById("q-" + missing[0].id);
      first.scrollIntoView({ behavior: "smooth", block: "center" });
      first.style.boxShadow = "0 0 0 3px var(--focus)";
      setTimeout(() => { first.style.boxShadow = ""; }, 1600);
      return;
    }

    const gaps = [];
    const ok = [];
    questions.forEach((q) => {
      const v = data.get(q.id);
      if (v === "no") gaps.push(q);
      else ok.push({ q, v });
    });
    const addressed = questions.length - gaps.length;
    const pct = Math.round((addressed / questions.length) * 100);
    let band = "early";
    let bandLabel = "Early stage";
    let bandText = "Several core duties still need work. Use the gap list below as a starting order, then the template pack when it is on sale.";
    if (pct >= 90) {
      band = "strong";
      bandLabel = "Strong readiness";
      bandText = "Most of the items in this check are in place. Review any remaining gaps, and keep watching the official text as later amendments appear.";
    } else if (pct >= 60) {
      band = "mid";
      bandLabel = "On the way";
      bandText = "A useful foundation is there, with clear gaps still to close before the main Data Fiduciary duties apply.";
    }

    const gapHtml = gaps.length
      ? gaps.map((q) => `<article class="gap"><h3>${q.text}</h3><p>${q.gap}</p><p class="cite">${q.cite}</p></article>`).join("")
      : "<p>No gaps were flagged by this check.</p>";

    const okHtml = ok.length
      ? `<ul class="ok-list">${ok.map(({ q, v }) => `<li>${q.text}${v === "na" ? " (marked not applicable)" : ""}</li>`).join("")}</ul>`
      : "";

    results.hidden = false;
    results.innerHTML = `
      <h2>Your results</h2>
      <div class="score">
        <div class="score-num">${pct}%</div>
        <div>
          <p class="band-${band}" style="margin:0;font-weight:700">${addressed} of ${questions.length} items addressed · ${bandLabel}</p>
          <p style="margin:.3rem 0 0">${bandText}</p>
        </div>
      </div>
      <p class="note"><strong>This is not a score from the Board, a certification, or a guarantee.</strong> It only reflects the yes/no answers you gave to this short checklist. Answers stay in your browser and are not sent to us.</p>
      <h3>Gaps to close</h3>
      ${gapHtml}
      <h3>Already marked as in place</h3>
      ${okHtml}
      <div class="btn-row">
        <button type="button" class="btn-ghost" id="copy-summary">Copy a text summary</button>
        <a class="btn" href="templates.html">See the template pack</a>
        <a class="btn" href="https://edgebefore-dpdp-weekend.vercel.app" target="_blank" rel="noopener">Reserve a seat (₹999)</a>
      </div>`;

    const summary = [
      "EdgeBefore DPDP Readiness Check — results summary",
      `Addressed: ${addressed} of ${questions.length} (${pct}%). Band: ${bandLabel}.`,
      "This is general information, not legal advice, and not a certification or guarantee.",
      "",
      "Gaps:",
      ...(gaps.length ? gaps.map((q, i) => `${i + 1}. ${q.text}\n   ${q.gap}\n   ${q.cite}`) : ["None flagged."]),
      "",
      "Marked as in place or not applicable:",
      ...ok.map(({ q, v }) => `- ${q.text}${v === "na" ? " [N/A]" : ""}`),
      "",
      "Official sources: DPDP Act 2023; DPDP Rules 2025 (G.S.R. 846(E), 13 November 2025); commencement notification G.S.R. 843(E)."
    ].join("\n");

    document.getElementById("copy-summary").addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(summary);
        this.textContent = "Copied";
      } catch (err) {
        this.textContent = "Copy failed — select and copy from a text box";
        const ta = document.createElement("textarea");
        ta.value = summary;
        results.appendChild(ta);
        ta.select();
      }
    });

    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
