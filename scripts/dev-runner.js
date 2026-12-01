import { spawn } from 'child_process';

console.log('[Runner] Starting CodeSpot Backend Server and Vite Dev Server...');

// Start Express Backend
const server = spawn('node', ['server/index.js'], {
  stdio: 'inherit',
  shell: true
});

// Start Vite Frontend
const client = spawn('npx', ['vite', '--host'], {
  stdio: 'inherit',
  shell: true
});

const cleanup = () => {
  console.log('\n[Runner] Shutting down processes...');
  server.kill();
  client.kill();
  process.exit(0);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
