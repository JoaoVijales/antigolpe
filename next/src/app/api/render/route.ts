import { NextResponse } from 'next/server';
import { spawn } from 'child_process';

export async function GET() {
  const html = await new Promise<string>((resolve, reject) => {
    const php = spawn('php', ['php/public/index.php']);

    let output = '';
    php.stdout.on('data', data => output += data);
    php.stderr.on('data', err => console.error('Erro PHP:', err.toString()));
    php.on('close', () => resolve(output));
    php.on('error', reject);
  });

  return new NextResponse(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html' },
  });
}