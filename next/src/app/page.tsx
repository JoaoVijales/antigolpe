import { redirect } from 'next/navigation';

export default function RootPage() {
  // Redireciona para o idioma padrão
  // O middleware do next-intl vai interceptar e redirecionar para o idioma apropriado
  redirect('/pt');
} 