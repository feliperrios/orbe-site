---
name: modern-web-guidance
description: Consulta os guias do time do Chrome sobre HTML, CSS e JavaScript do navegador (janelas, formulários, preenchimento automático, animação, imagens, acessibilidade). Use ao criar ou refazer um componente de tela ou um recurso do navegador. Não use para trocar texto ou cor, nem para banco, funções do Supabase, testes ou configuração.
---

# Guias da web moderna (Google Chrome, ajustados aos apps Orbe)

1. Procure com 2 a 5 palavras em inglês, um assunto por vez:
   ```sh
   npx -y modern-web-guidance@1.0.5 search "confirmation modal dialog" --telemetry=false
   ```
2. Leia só o guia que serve ao pedido, pelo `id` da busca. Guia grande vai para um arquivo temporário, que o comando informa:
   ```sh
   npx -y modern-web-guidance@1.0.5 retrieve "dialog" --telemetry=false
   ```
3. Aplique só o que o pedido precisa. Nada serve, ou sem internet: siga sem o guia.

Mantenha `--telemetry=false` em todo comando e o `.mwgrc` na raiz: os dois desligam o envio de estatísticas ao Google. Não use `install`, `update` nem `@latest`.

## Os padrões Orbe valem mais que os guias
- **Menor mudança completa (PonyTail):** um guia não é motivo para refazer o que já funciona nem para tirar função, validação ou tratamento de erro. O que achar fora do pedido vira anotação.
- **O que já existe vem primeiro:** componentes, animações e navegação do app, antes de criar outro.
- **Exclusão:** a confirmação abre num card junto do registro, nunca numa janela.
- **Zoom travado no celular** é pedido do Felipe: mantenha.
- **Cards primeiro:** não troque cards por tabela ou lista.
- **iPhone conta:** recurso que o Safari não tem precisa funcionar sem ele, como o guia indicar.
- **Sem biblioteca nova** nem polyfill por causa de um guia. A CSP do `_headers` não afrouxa.
- **Textos** em português, com inglês como tradução.

## Origem
Pacote `modern-web-guidance` 1.0.5 (`GoogleChrome/modern-web-guidance`), código Apache-2.0 e guias CC BY 4.0. A versão é fixa: para atualizar, leia a nova antes de trocar o número.
