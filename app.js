const express = require('express');
const os = require('os');
const app = express();
const port = Number(process.env.PORT || 3000);
const startedAt = Date.now();

app.use(express.json());
const deployments = [];
let nextId = 1;

app.get('/', (_req, res) => res.json({ project: 'Node.js Deployment API', message: 'Container is running', endpoints: ['/health', '/info', '/deployments'] }));
app.get('/health', (_req, res) => res.status(200).json({ status: 'healthy', service: 'node-express-deployment-api' }));
app.get('/info', (_req, res) => res.json({ hostname: os.hostname(), platform: `${os.type()} ${os.release()}`, node_version: process.version, uptime_seconds: Math.round((Date.now() - startedAt) / 1000), environment: process.env.APP_ENV || 'development' }));
app.get('/deployments', (_req, res) => res.json(deployments));
app.post('/deployments', (req, res) => {
  const { application, version, environment } = req.body || {};
  if (!application || !version || !environment) return res.status(400).json({ error: 'application, version and environment are required' });
  const deployment = { id: nextId++, application, version, environment, status: 'queued', created_at: new Date().toISOString() };
  deployments.push(deployment);
  return res.status(201).json(deployment);
});
app.listen(port, '0.0.0.0', () => console.log(`Deployment API listening on port ${port}`));
