import { useEffect, useRef, useState } from 'react';

interface UseSectionObserverOptions {
  threshold?: number | number[]; // Threshold para o Intersection Observer
  rootMargin?: string; // Margin ao redor do root para expandir ou shrink the bounds of the root
}

export const useSectionObserver = (options?: UseSectionObserverOptions) => {
  const elementRef = useRef<HTMLElement>(null); // Referência para o elemento a ser observado
  const [isIntersecting, setIsIntersecting] = useState(false); // Estado para indicar se está intersectando

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Criar o observador
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Atualiza o estado com base na intersecção
        setIsIntersecting(entry.isIntersecting);
      },
      options // Passar as opções (threshold, rootMargin)
    );

    // Começar a observar o elemento
    observer.observe(element);

    // Limpar o observador no cleanup
    return () => {
      observer.unobserve(element);
    };
  }, [options]); // Dependências: options (se mudarem, recria o observer)

  // Retorna a referência para o elemento e o estado de intersecção
  return [elementRef, isIntersecting] as const;
}; 