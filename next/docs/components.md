# components/

Componentes reutilizáveis de interface, organizados em subpastas por domínio (ex: `Alert/`, `Button/`, `Chat/`, `Dashboard/`, `Header/`, `Footer/`, `ui/`). Cada componente é responsável por uma parte visual ou funcional da UI, promovendo reutilização e padronização.

## Exemplo de Implementação de Componente

```tsx
// components/Button/PrimaryButton.tsx
import React from 'react';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export function PrimaryButton({ children, onClick }: Props) {
  return (
    <button className="btn-primary" onClick={onClick}>
      {children}
    </button>
  );
}
```

## Exemplo de Uso de Componente

```tsx
// Em uma página ou outro componente
import { PrimaryButton } from '../components/Button/PrimaryButton';

<PrimaryButton onClick={() => alert('Clicou!')}>
  Clique aqui
</PrimaryButton>
```
