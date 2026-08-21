import { spawn } from 'child_process';

const rawArgs = process.argv.slice(2);
const nextArgs = ['dev'];

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === '--host') {
    const hostVal = rawArgs[i + 1] || '0.0.0.0';
    nextArgs.push('-H', hostVal);
    i++;
  } else if (arg.startsWith('--host=')) {
    nextArgs.push('-H', arg.split('=')[1]);
  } else if (arg === '--port' || arg === '-p') {
    const portVal = rawArgs[i + 1] || '3000';
    nextArgs.push('-p', portVal);
    i++;
  } else if (arg.startsWith('--port=')) {
    nextArgs.push('-p', arg.split('=')[1]);
  } else if (arg === '-H' || arg === '--hostname') {
    nextArgs.push(arg, rawArgs[i + 1] || '0.0.0.0');
    i++;
  } else {
    nextArgs.push(arg);
  }
}

if (!nextArgs.includes('-p')) {
  nextArgs.push('-p', '3000');
}
if (!nextArgs.includes('-H') && !nextArgs.includes('--hostname')) {
  nextArgs.push('-H', '0.0.0.0');
}

const child = spawn('npx', ['next', ...nextArgs], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});

child.on('error', (err) => {
  console.error('Failed to start next dev:', err);
  process.exit(1);
});
