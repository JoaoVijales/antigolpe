# lib/

Funções utilitárias e integrações externas.

- **firebase.ts**: Inicializa e exporta instâncias do Firebase (auth, etc.) usando variáveis de ambiente, garantindo inicialização única.
- **renderPHP.ts**: Permite executar scripts PHP do backend via Node.js, útil para integração ou renderização de conteúdo dinâmico.
- **stripe.ts**: Inicializa o Stripe.js para pagamentos, usando a chave pública definida em variáveis de ambiente.

## Exemplo de Implementação de Utilitário

```ts
// lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = { /* ... */ };
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
export { app, auth };
```

## Exemplo de Uso de Utilitário

```ts
import { auth } from '../lib/firebase';
// Usar auth para autenticação Firebase
```
