import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('standalone release metadata is public MITNC-1.0 with upstream attribution', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const license = fs.readFileSync(path.join(root, 'LICENSE'), 'utf8');
  const notices = fs.readFileSync(path.join(root, 'THIRD_PARTY_NOTICES.md'), 'utf8');
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const deployWorkflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'deploy.yml'), 'utf8');

  assert.equal(pkg.version, '2.4.8');
  assert.equal(pkg.private, false);
  assert.equal(pkg.license, 'SEE LICENSE IN LICENSE');
  assert.equal(pkg.repository?.url, 'git+https://github.com/Amiyadesi/geoscore.git');
  assert.match(license, /^MIT \+ NO CLAUDE License \(MITNC-1\.0\)/m);
  assert.match(notices, /sprawf\/geoscore/);
  assert.match(readme, /License and attribution/);
  assert.match(deployWorkflow, /GEOSCORE_MONITOR_TOKEN_PEPPER:\s*\$\{\{ secrets\.GEOSCORE_MONITOR_TOKEN_PEPPER \}\}/);
  assert.match(deployWorkflow, /MONITOR_TOKEN_PEPPER:\s*process\.env\.GEOSCORE_MONITOR_TOKEN_PEPPER/);
  assert.match(deployWorkflow, /CF_TEMP_MAIL_BASE_URL:\s*process\.env\.GEOSCORE_CF_TEMP_MAIL_BASE_URL/);
  assert.match(deployWorkflow, /CF_TEMP_MAIL_SEND_API_KEY:\s*process\.env\.GEOSCORE_CF_TEMP_MAIL_SEND_API_KEY/);
  assert.match(deployWorkflow, /GSC_CLIENT_ID:\s*process\.env\.GEOSCORE_GSC_CLIENT_ID/);
  assert.match(deployWorkflow, /GSC_CLIENT_SECRET:\s*process\.env\.GEOSCORE_GSC_CLIENT_SECRET/);
  assert.match(deployWorkflow, /BING_WEBMASTER_API_KEY:\s*process\.env\.GEOSCORE_BING_WEBMASTER_API_KEY/);
  assert.doesNotMatch(readme, /private operational repository|not currently licensed for redistribution/i);
  assert.equal(fs.existsSync(path.join(root, 'LICENSE-STATUS.md')), false);
});

test('optional SigNoz reporting keeps its ingestion key out of tracked configuration', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const workerConfig = fs.readFileSync(path.join(root, 'wrangler.jsonc'), 'utf8');
  const deployWorkflow = fs.readFileSync(path.join(root, '.github', 'workflows', 'deploy.yml'), 'utf8');
  const vars = JSON.parse(workerConfig).vars;

  assert.match(readme, /SIGNOZ_INGESTION_KEY/);
  assert.match(readme, /SIGNOZ_OTLP_ENDPOINT/);
  assert.equal(vars.SIGNOZ_INGESTION_KEY, undefined);
  assert.equal(vars.SIGNOZ_OTLP_ENDPOINT, 'https://ingest.us2.signoz.cloud');
  assert.match(deployWorkflow, /GEOSCORE_SIGNOZ_INGESTION_KEY:\s*\$\{\{ secrets\.GEOSCORE_SIGNOZ_INGESTION_KEY \}\}/);
  assert.match(deployWorkflow, /SIGNOZ_INGESTION_KEY:\s*process\.env\.GEOSCORE_SIGNOZ_INGESTION_KEY/);
  assert.doesNotMatch(workerConfig, /signoz-ingestion-key/i);
});
