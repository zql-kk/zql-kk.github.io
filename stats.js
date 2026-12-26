async function readStats(url) {
  const response = await fetch(url, { cache: "no-cache", signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

async function refreshStars() {
  let total = 0;
  const counts = new Map();
  for (let page = 1; ; page++) {
    const repos = await readStats(
      "https://api.github.com/users/zql-kk/repos?type=owner&per_page=100&page=" + page
    );
    if (!Array.isArray(repos) || (page === 1 && !repos.length)) return;
    for (const repo of repos) {
      if (!Number.isSafeInteger(repo.stargazers_count) || repo.stargazers_count < 0) return;
      total += repo.stargazers_count;
      counts.set(repo.name, repo.stargazers_count);
    }
    if (repos.length < 100) break;
  }
  for (const [name, value] of counts) {
    const counter = document.getElementById("stars-" + name);
    if (counter) counter.textContent = value.toLocaleString("en-US");
  }
  const stars = document.querySelector("#stars");
  stars.textContent = total.toLocaleString("en-US");
  stars.closest("a").title = "Total stars across public repositories as of " + new Date().toLocaleString();
}

async function refreshCitations() {
  // Read the committed data even when a bot commit does not rebuild Pages.
  const data = await readStats(
    "https://raw.githubusercontent.com/zql-kk/zql-kk.github.io/main/citations.json"
  );
  if (!Number.isSafeInteger(data.citations) || data.citations <= 0 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(data.updated)) return;
  const count = document.querySelector("#citations");
  count.textContent = data.citations.toLocaleString("en-US");
  count.closest("a").title = "Total citations as of " + data.updated;
}

function saveMetric(id) {
  const count = document.getElementById(id);
  localStorage.setItem("zql-" + id, JSON.stringify([count.textContent, count.closest("a").title]));
}

// Keep the last successful value if the network or either API is unavailable.
for (const [id, refresh] of [["stars", refreshStars], ["citations", refreshCitations]]) {
  try {
    const cached = JSON.parse(localStorage.getItem("zql-" + id));
    if (cached && /^[\d,]+$/.test(cached[0])) {
      const count = document.getElementById(id);
      count.textContent = cached[0];
      count.closest("a").title = cached[1];
    }
  } catch {
    // Storage is optional. The verified HTML values also work offline.
  }
  refresh().then(() => saveMetric(id)).catch(() => {});
}
