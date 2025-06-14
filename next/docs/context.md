# context/

Gerencia estados globais da aplicação usando React Context API.

- **AuthContext.tsx**: Fornece autenticação de usuários via Firebase, incluindo login, registro, login com Google, atualização de perfil e gerenciamento de sessão. Utiliza variáveis de ambiente para configuração segura do Firebase e integra com serviços backend para autenticação e atualização de dados do usuário.

## Exemplo de Implementação de Contexto

```tsx
// context/AuthContext.tsx
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext({ isAuthenticated: false });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  return (
    <AuthContext.Provider value={{ isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

## Exemplo de Uso do Contexto

```tsx
import { useAuth } from '../context/AuthContext';

const { isAuthenticated } = useAuth();
if (isAuthenticated) {
  // Renderiza conteúdo protegido
}
```
