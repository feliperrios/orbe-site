---
name: web-design-guidelines
description: Revisa telas (acessibilidade, foco, formulários, celular, tema escuro, desempenho) pelas regras de interface da Vercel. Use ao criar ou mudar tela, antes de abrir o PR, ou quando pedirem para revisar a interface.
---

# Revisão de interface (regras da Vercel, ajustadas aos apps Orbe)

1. Leia [references/command.md](references/command.md). Não busque as regras na internet.
2. Leia só os arquivos de tela que mudaram, ou os que foram pedidos.
3. Aponte em português, no formato `arquivo:linha - problema`, do mais grave ao mais leve.
4. Só corrija o que faz parte do pedido. O resto vira anotação, sem mudar a tela.

## Os padrões Orbe valem mais que as regras
- **Zoom travado no celular** é pedido do Felipe: não aponte.
- **Exclusão:** a confirmação abre num card junto do registro, nunca numa janela.
- **Textos:** português, com inglês como tradução. Ignore Title Case, "&" no lugar de "e" e as demais regras de escrita em inglês.
- **Cards primeiro:** não troque cards por tabela ou lista.
- **Sem biblioteca nova** por causa de uma regra (`virtua`, `nuqs` e parecidas).
- **Não se aplicam:** Hydration Safety (não há servidor) e as classes do Tailwind; use o CSS equivalente.

## Origem
`vercel-labs/web-interface-guidelines`, commit `434b7f91364665f2f733b310ec54809bf8f37937`, licença MIT ([LICENSE](LICENSE)). O `references/command.md` é cópia sem mudanças (SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`). Para atualizar, leia a versão nova antes de trocar.
