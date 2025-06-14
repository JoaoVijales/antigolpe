# services/

Serviços para comunicação com APIs e backend.

- **apiService.ts**: Classe utilitária para requisições HTTP, padronizando headers e tratamento de erros.
- **backendService.ts**: Classe que centraliza chamadas ao backend para autenticação, registro, atualização de perfil, etc., utilizando o `ApiService`.
- **contactService.ts**: Serviço para envio de emails de contato, consumindo a rota `/api/contact` e tratando respostas e erros.

## Exemplo de Implementação de Serviço

```ts
// services/apiService.ts
export class ApiService {
  static async apiFetch(url: string, options: any = {}) {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Erro na requisição');
    return response.json();
  }
}
```

## Exemplo de Uso de Serviço

```ts
import { ApiService } from '../services/apiService';

ApiService.apiFetch('/api/rota').then(data => console.log(data));
```
