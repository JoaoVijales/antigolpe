import { useEffect, useRef } from 'react';

// TODO: Refatorar a lógica de cálculo de progresso se necessário
const getScrollProgress = (element: HTMLElement): number => {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const elementTop = rect.top;
  const elementHeight = rect.height;

  // Calcula o progresso baseado na posição do elemento
  let progress = 0;

  if (elementTop < windowHeight) {
    // Lógica original baseada na proporção visível do elemento
    // math.min(1, (windowHeight - elementTop) / (windowHeight + elementHeight));

    // Simplificado: considera a parte superior do elemento cruzando a linha inferior da janela
    // progress = 1 quando elementTop está no topo da janela ou acima
    // progress = 0 quando elementTop está abaixo da linha inferior da janela
    progress = Math.max(0, Math.min(1, (windowHeight - elementTop) / windowHeight));

  }

  return progress;
};

// Hook para aplicar animação baseada em scroll
export const useScrollAnimation = (elementRef: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const progress = getScrollProgress(element);

      // Lógica original adicionava a classe 'animate' se progress > 0.1
      // Mantendo essa lógica por enquanto
      if (progress > 0.1) {
        element.classList.add('animate');
      } else {
        element.classList.remove('animate');
      }
    };

    // Adiciona o listener de scroll
    window.addEventListener('scroll', handleScroll);
    // Executa a checagem inicial caso o elemento já esteja na viewport
    handleScroll();

    // Limpa o listener no cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [elementRef]); // Dependência: elementRef
}; 