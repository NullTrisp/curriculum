import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';

const {
  GH_REPO, PR_NUMBER, GITHUB_OUTPUT, PREVIEW_ARTIFACT, PREVIEW_SHA,
  PREVIEW_PROJECT, PREVIEW_REGION, PREVIEW_SERVICE, PREVIEW_URL,
} = process.env;
const marker = '<!-- curriculum-cloud-run-preview -->';

function gh(...args) {
  return JSON.parse(execFileSync('gh', ['api', ...args], { encoding: 'utf8' }) || 'null');
}

function previewCommit() {
  const pr = gh(`repos/${GH_REPO}/pulls/${PR_NUMBER}`);
  const active = pr.state === 'open' && pr.base.ref === 'master'
    && pr.head.repo?.full_name === GH_REPO
    && pr.labels.some(({ name }) => name === 'deploy-preview');

  if (!active) return '';
  if (!/^[a-f0-9]{40}$/.test(pr.head.sha)) throw new Error('Invalid PR commit SHA');
  return pr.head.sha;
}

function botComments() {
  const pages = gh('--paginate', '--slurp', `repos/${GH_REPO}/issues/${PR_NUMBER}/comments?per_page=100`);
  return pages.flat().filter(({ body, user }) =>
    user?.login === 'github-actions[bot]' && body?.startsWith(marker));
}

function removePreview() {
  const options = ['--project', PREVIEW_PROJECT, '--region', PREVIEW_REGION];
  const services = execFileSync('gcloud', [
    'run', 'services', 'list', ...options,
    '--filter', `metadata.name=${PREVIEW_SERVICE}`, '--format', 'value(metadata.name)',
  ], { encoding: 'utf8' });

  if (services.trim().split('\n').includes(PREVIEW_SERVICE)) {
    execFileSync('gcloud', ['run', 'services', 'delete', PREVIEW_SERVICE, ...options, '--quiet'], {
      stdio: 'inherit',
    });
  }
  for (const { id } of botComments()) {
    gh('--method', 'DELETE', `repos/${GH_REPO}/issues/comments/${id}`);
  }
}

function postPreview() {
  const body = `${marker}\nLa preview del commit \`${PREVIEW_SHA.slice(0, 7)}\` está lista en [Cloud Run](${PREVIEW_URL}).`;
  const [comment] = botComments();
  if (comment) {
    gh('--method', 'PATCH', `repos/${GH_REPO}/issues/comments/${comment.id}`, '-f', `body=${body}`);
  } else {
    gh('--method', 'POST', `repos/${GH_REPO}/issues/${PR_NUMBER}/comments`, '-f', `body=${body}`);
  }
}

const commit = previewCommit();

switch (process.argv[2]) {
  case 'plan':
    appendFileSync(GITHUB_OUTPUT, `sha=${commit}\n`);
    break;
  case 'action': {
    let next = 'skip';
    if (!commit) next = 'delete';
    else if (commit === PREVIEW_SHA && PREVIEW_ARTIFACT) next = 'deploy';
    appendFileSync(GITHUB_OUTPUT, `next=${next}\n`);
    break;
  }
  case 'finish':
    if (!commit) removePreview();
    else if (PREVIEW_URL) postPreview();
    break;
  default:
    throw new Error('Unknown preview operation');
}
