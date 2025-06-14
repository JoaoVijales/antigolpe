# hooks/

Hooks customizados para lógica reutilizável.

- **useScrollAnimation.ts**: Aplica animações em elementos com base no progresso do scroll, adicionando/removendo classes CSS conforme o elemento entra ou sai da viewport.
- **useSectionObserver.ts**: Utiliza Intersection Observer para detectar quando um elemento entra na viewport, útil para animações ou carregamento sob demanda.

## Exemplo de Implementação de Hook

```tsx
// hooks/useScrollAnimation.ts
import { useEffect } from 'react';

export function useScrollAnimation(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      if (window.scrollY > 100) {
        el.classList.add('animate');
      } else {
        el.classList.remove('animate');
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref]);
}
```

## Exemplo de Uso de Hook

```tsx
import { useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ref = useRef<HTMLDivElement>(null);
useScrollAnimation(ref);

return <div ref={ref}>Conteúdo animado</div>;
```
