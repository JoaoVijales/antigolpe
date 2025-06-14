# Documentação Geral do Projeto AntiGolpe

Este projeto é composto por três principais módulos, cada um implementado em uma tecnologia diferente:

## 1. Backend PHP
- **Localização:** `php/`
- **Descrição:** Responsável por funcionalidades legadas, APIs e integração com sistemas externos.
- **Documentação específica:**
  - `php/docs/README.md`
  - `php/docs/API.md`
  - `php/docs/ARCHITECTURE.md`

## 2. Backend Python (Django)
- **Localização:** `django/`
- **Descrição:** Gerencia regras de negócio, processamento de mensagens, integração com serviços de terceiros (ex: WhatsApp, OpenAI, Firebase).
- **Documentação específica:**
  - `django/docs/README.md`
  - `django/docs/scam_detector_admin.md`
  - `django/docs/whatsapp_bot_services.md`

## 3. Frontend Next.js
- **Localização:** `next/`
- **Descrição:** Interface web moderna para interação com usuários e administração do sistema.
- **Documentação específica:**
  - `next/README.md`

## 4. Infraestrutura
- **Localização:** `infra/`
- **Descrição:** Contém arquivos de configuração para Docker, Nginx e orquestração dos serviços.

## Como navegar na documentação
- Consulte os arquivos `README.md` de cada módulo para instruções de instalação, configuração e uso.
- Para detalhes técnicos, veja os arquivos `.md` dentro das pastas `docs/` de cada módulo.

## Observações
- Certifique-se de configurar corretamente as variáveis de ambiente em cada módulo (`.env`, `settings.py`, etc).
- Para dúvidas ou contribuições, consulte os guias de contribuição em cada módulo.
