async function loadDashboard() {
  const message = document.getElementById("message");
  if (message) message.textContent = "Loading latest project data...";
  try {
    const response = await fetch("logs/nightwatch-log.jsonl", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load nightwatch-log.jsonl. Confirm the local server is running.");
    const raw = await response.text();
    const records = raw.split(/\r?\n/).filter(x => x.trim()).map(x => JSON.parse(x));
    if (!records.length) throw new Error("No collection records found.");
    const latest = records[records.length - 1];
    const issues = Array.isArray(latest.issues) ? latest.issues : [];
    const count = p => issues.filter(i => String(i.priority || "").toUpperCase() === p).length;
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    set("total", latest.totalIssues ?? issues.length);
    set("critical", count("CRITICAL")); set("high", count("HIGH")); set("medium", count("MEDIUM"));
    set("criticalDetail", count("CRITICAL")); set("highDetail", count("HIGH"));
    set("mediumDetail", count("MEDIUM")); set("lowDetail", count("LOW"));
    set("repository", latest.repository || "--");
    set("lastRun", latest.timestamp ? new Date(latest.timestamp).toLocaleString() : "--");
    set("logRecords", records.length); set("recordCount", records.length + " collection records");

    const body = document.getElementById("issues");
    if (body) {
      body.replaceChildren();
      if (!issues.length) {
        const tr = document.createElement("tr"), td = document.createElement("td");
        td.colSpan = 5; td.textContent = "No issues found in the latest collection.";
        tr.appendChild(td); body.appendChild(tr);
      }
      for (const issue of issues) {
        const tr = document.createElement("tr");
        const addCell = value => { const td = document.createElement("td"); td.textContent = value; tr.appendChild(td); return td; };
        addCell("#" + (issue.number ?? "--")); addCell(issue.title || "Untitled issue");
        const priorityCell = addCell("");
        const badge = document.createElement("span");
        const priority = String(issue.priority || "LOW").toUpperCase();
        badge.className = "priority p-" + priority.toLowerCase(); badge.textContent = priority;
        priorityCell.appendChild(badge);
        addCell(issue.status || "Unknown");
        const linkCell = addCell("");
        try {
          const url = new URL(issue.url);
          if (url.protocol === "https:" && url.hostname === "github.com") {
            const a = document.createElement("a"); a.className = "issue-link";
            a.href = url.href; a.target = "_blank"; a.rel = "noopener noreferrer";
            a.textContent = "View issue ↗"; linkCell.appendChild(a);
          } else linkCell.textContent = "Link unavailable";
        } catch { linkCell.textContent = "Link unavailable"; }
        body.appendChild(tr);
      }
    }

    const activityRows = document.getElementById("activityRows");
    if (activityRows) {
      activityRows.replaceChildren();
      records.slice(-20).reverse().forEach((record, index) => {
        const tr = document.createElement("tr");
        [String(records.length - index), record.timestamp ? new Date(record.timestamp).toLocaleString() : "--",
         record.repository || "--", String(Array.isArray(record.issues) ? record.issues.length : (record.totalIssues ?? 0))]
        .forEach(value => { const td = document.createElement("td"); td.textContent = value; tr.appendChild(td); });
        activityRows.appendChild(tr);
      });
    }

    const checkpointResponse = await fetch("logs/checkpoint.json", { cache: "no-store" });
    if (checkpointResponse.ok) {
      const checkpoint = await checkpointResponse.json();
      if (Array.isArray(checkpoint)) {
        set("processed", checkpoint.length); set("processedIds", checkpoint.length ? checkpoint.join(", ") : "None");
      } else {
        set("processed", "Unexpected format"); set("processedIds", "Checkpoint is not an array");
      }
    } else { set("processed", "Unavailable"); set("processedIds", "Unavailable"); }
    if (message) message.textContent = "Issue data loaded successfully.";
  } catch (error) {
    if (message) message.textContent = "Dashboard data unavailable: " + error.message;
  }
}
document.addEventListener("DOMContentLoaded", loadDashboard);
