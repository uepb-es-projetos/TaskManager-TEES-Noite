const fs = require('fs');
const path = require('path');

const REPOSITORY = process.env.GITHUB_REPOSITORY || 'uepb-es-projetos/TaskManager-ES2-Manha';
const TOKEN = process.env.GITHUB_TOKEN || '';
const OUT_PATH = path.resolve(__dirname, '..', 'data', 'risks.json');

async function fetchAllOpenIssues() {
  const issues = [];
  let page = 1;

  while (page <= 10) {
    const url = `https://api.github.com/repos/${REPOSITORY}/issues?state=open&per_page=100&page=${page}`;
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'uepb-es-projetos-sync'
    };
    if (TOKEN) {
      headers.Authorization = `Bearer ${TOKEN}`;
    }

    const res = await fetch(url, { headers });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`GitHub API ${res.status}: ${txt}`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    for (const item of batch) {
      if (!item.pull_request) {
        issues.push({
          number: item.number,
          title: item.title,
          body: item.body || '',
          html_url: item.html_url,
          created_at: item.created_at,
          updated_at: item.updated_at,
          user: item.user ? { login: item.user.login } : { login: 'github' },
          labels: Array.isArray(item.labels) ? item.labels.map((l) => l.name) : []
        });
      }
    }

    if (batch.length < 100) break;
    page += 1;
  }

  return issues;
}

async function main() {
  const issues = await fetchAllOpenIssues();

  if (fs.existsSync(OUT_PATH)) {
    try {
      const existing = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'));
      if (existing && JSON.stringify(existing.issues) === JSON.stringify(issues)) {
        console.log(`No issue changes (${issues.length} open); keeping existing ${OUT_PATH}`);
        return;
      }
    } catch (e) {}
  }

  const payload = {
    repository: REPOSITORY,
    updatedAt: new Date().toISOString(),
    total: issues.length,
    issues
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Synced ${issues.length} open issue(s) to ${OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
