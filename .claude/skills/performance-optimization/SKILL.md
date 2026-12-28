---
name: performance-optimization
description: Investiga e corrige lentidão medindo antes e depois. Use quando algo estiver lento (abertura do app, toque, lista, consulta ao banco) ou quando pedirem para melhorar o desempenho. Não use sem sinal de lentidão.
---

# Desempenho (Addy Osmani, ajustado aos apps Orbe)

Siga [references/processo.md](references/processo.md): medir, achar a causa, corrigir uma coisa por vez, medir de novo do mesmo jeito. Exemplos de correção em [references/optimization-patterns.md](references/optimization-patterns.md); abra só a parte da causa encontrada.

Uma otimização que não melhora além da variação das medições é desfeita. Isso vale só para a otimização que você acabou de fazer, nunca para função que já existia.

## Os padrões Orbe valem mais que o processo
- **Nada se perde:** não corte função, validação, segurança, acessibilidade nem tratamento de erro para ganhar tempo.
- **Medir de graça:** Playwright com servidor falso para comparar antes e depois, e os registros do Supabase para o tempo real. Diga qual dos dois usou.
- **Sem biblioteca nova** (`web-vitals`, `react-window`, `bundlesize`, Lighthouse CI) e sem etapa nova no GitHub Actions, a não ser que o Felipe peça.
- **Login:** só dispare pedidos em paralelo depois de `await token()`, onde ele existir. Vários pedidos com o token vencido podem derrubar a sessão.
- **Banco de produção:** `EXPLAIN ANALYZE` executa o comando, então só em `SELECT`. Índice novo vai em arquivo SQL no PR, para o Felipe rodar.
- **Cache:** nunca guarde resposta de um usuário onde outro possa receber.
- **Tentativas:** os números de antes e depois, e o que foi desfeito, vão na descrição do PR. Não crie `PERF.md`.

## Origem
`addyosmani/agent-skills`, commit `702dac3bb2282d8c88c003acb15070e21331cd08`, licença MIT ([LICENSE](LICENSE)). Cópias sem mudanças: `processo.md` é o `SKILL.md` original (SHA-256 `4faf8222e2f1adf55458501bb3ab16fee81b229041421a8b733feb545af26853`) e `optimization-patterns.md` (SHA-256 `49574da9a3bdc55b15779a124cb4bfbc9e61116f5253329b676c88fdaa443550`). O `performance-checklist.md`, que os dois citam, ficou de fora. Para atualizar, leia a versão nova antes de trocar.
