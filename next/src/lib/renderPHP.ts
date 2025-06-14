import { spawn } from 'child_process';

export function renderPHP(scriptName: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const php = spawn('php', [`php/${scriptName}`]);

    let output = '';
    php.stdout.on('data', data => output += data);
    php.stderr.on('data', err => console.error('Erro PHP:', err.toString()));

    php.on('close', () => {
      resolve(output);
    });
    php.on('error', reject);
  });
}
