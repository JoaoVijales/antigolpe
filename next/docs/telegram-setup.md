# Configuração do Bot do Telegram

## Problemas Comuns e Soluções

### 1. O botão do Telegram não aparece
- Verifique se o bot `@ECiladaBot` está ativo e funcionando
- Confirme se o nome do bot está correto no código: `data-telegram-login="ECiladaBot"`

### 2. O callback não é executado após o login
- Verifique se o callback `window.onTelegramAuth` está definido antes do script ser carregado
- Confirme se não há erros no console do navegador
- Verifique se o domínio está autorizado no bot do Telegram

### 3. Configuração do Bot no Telegram

#### Passos para configurar o bot:
1. Fale com @BotFather no Telegram
2. Crie um novo bot ou use o bot existente
3. Configure o domínio autorizado:
   ```
   /setdomain
   SeuBotName
   seu-dominio.com
   ```

#### Configurações necessárias no bot:
- **Domain**: Deve incluir o domínio onde o widget será usado
- **Commands**: Configure comandos básicos se necessário
- **Privacy**: Configure a privacidade conforme necessário

### 4. Verificação da Implementação

#### Logs para verificar:
1. `[TelegramLogin] Script do Telegram carregado com sucesso`
2. `[TelegramLogin] Callback executado com usuário: {...}`
3. `[TelegramLogin] Usuário autenticado com sucesso: {...}`

#### Se os logs não aparecem:
- Verifique se o script está sendo carregado
- Confirme se o callback está sendo definido corretamente
- Teste com o callback manual implementado

### 5. Estrutura do Usuário do Telegram

O objeto retornado pelo Telegram deve ter esta estrutura:
```javascript
{
  id: number,           // ID único do usuário
  first_name: string,   // Nome do usuário
  last_name?: string,   // Sobrenome (opcional)
  username?: string,    // @username (opcional)
  photo_url?: string,   // URL da foto (opcional)
  auth_date: number,    // Timestamp da autenticação
  hash: string          // Hash para validação
}
```

### 6. Debug e Teste

Para testar se o problema está na implementação:
1. Abra o console do navegador
2. Verifique se há erros de JavaScript
3. Procure pelos logs específicos do TelegramLogin
4. Teste o callback manual que foi implementado

### 7. Soluções Alternativas

Se o widget do Telegram não funcionar:
1. Implementar login manual com User ID
2. Usar a API do Telegram diretamente
3. Implementar autenticação via link direto

## Comandos Úteis para Debug

```javascript
// Verificar se o callback está definido
console.log('Callback definido:', typeof window.onTelegramAuth);

// Verificar se o script foi carregado
console.log('Script carregado:', document.querySelector('script[src*="telegram-widget.js"]'));

// Testar callback manualmente
if (window.onTelegramAuth) {
  window.onTelegramAuth({
    id: 123456789,
    first_name: 'Teste',
    username: 'teste_user',
    auth_date: Math.floor(Date.now() / 1000),
    hash: 'test_hash'
  });
}
``` 