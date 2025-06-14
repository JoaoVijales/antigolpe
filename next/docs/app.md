# app/

Contém as páginas e rotas principais da aplicação, organizando a navegação e a renderização de conteúdo. Subdiretórios como `dashboard/`, `profile/`, `checkout/`, etc., representam rotas específicas. Arquivos como `layout.tsx` e `globals.css` definem o layout global e estilos.

## Exemplo de Implementação de Página

```tsx
// app/page.tsx
import React from 'react';

export default function HomePage() {
  return (
    <main>
      <h1>Bem-vindo ao AntiGolpe!</h1>
      <p>Esta é a página inicial do sistema.</p>
    </main>
  );
}
```

## Exemplo de Uso de Layout Global

```tsx
// app/layout.tsx
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
```

## Exemplo de Rota Protegida

```tsx
// app/dashboard/page.tsx
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function DashboardPage() {
  const { isAuthenticated } = useContext(AuthContext);
  if (!isAuthenticated) {
    return <p>Acesso restrito. Faça login para continuar.</p>;
  }
  return <div>Conteúdo do dashboard</div>;
}
```
