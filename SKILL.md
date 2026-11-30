---
name: landpage-creator
description: Cria landing pages de captura de leads a partir da URL de uma empresa, produto ou SaaS, escolhendo a estratégia de funil adequada (freemium, VSL + quiz, lead magnet, webinar, trial, waitlist). Use quando o usuário pedir uma landing page, funil de vendas ou página de captura.
---

# Landpage Creator

Gera uma landing page HTML única, responsiva e pronta para publicar, a partir da análise de uma URL.

## Fluxo

1. **Coletar entrada**: URL da empresa, produto ou SaaS. Perguntar, se não estiver claro: público-alvo, ticket médio, país (Brasil por padrão), objetivo (lead, trial, venda direta).
2. **Analisar a URL** (WebFetch): extrair proposta de valor, público, dores, benefícios, diferenciais, preços, provas sociais existentes, CTA atual e tom de voz. Pesquisar concorrentes com WebSearch quando houver dúvida de posicionamento.
3. **Resumir o diagnóstico** em um bloco curto: produto, público, principal dor, objeções prováveis, lacunas (ex.: sem prova social).
4. **Escolher a estratégia** consultando `playbooks/`:
   - SaaS com ticket baixo e uso self-service: `freemium.md`
   - Produto caro ou serviço que exige convencimento: `vsl-quiz.md`
   - Conteúdo gratuito como isca: `lead-magnet.md`
   - Venda que precisa de demonstração ao vivo: `webinar.md`
   Justificar a escolha em uma frase e apresentar a alternativa principal.
5. **Gerar a página** a partir de `templates/base.html`, preenchendo as seções do playbook escolhido. Quiz e formulário usam `templates/quiz.js`.
6. **Revisar** com `checklists/qa-lgpd.md`.
7. **Entregar**: arquivo HTML em `output/` ou publicação como artifact, com resumo do funil escolhido e próximos passos.

## Regras de copy e conteúdo

- Nunca inventar depoimentos, números, selos, clientes ou resultados. Quando faltar prova real, inserir placeholder marcado como `[PROVA SOCIAL: inserir]`.
- Usar linguagem do público identificada na análise, não jargão da empresa.
- Um CTA principal por seção. Repetir o CTA ao longo da página.
- Preço e garantia só com dados confirmados na URL ou fornecidos pelo usuário.
- Seguir a estrutura AIDA ou PAS na seção principal.

## Conformidade

- Formulários devem ter checkbox de consentimento e link para política de privacidade (LGPD).
- Não coletar dados sensíveis além do necessário para o lead (nome, e-mail, telefone, empresa).
- Não incluir pixels de rastreamento sem indicar que o usuário precisa configurar os próprios IDs.

## Saída

Uma página HTML autocontida (CSS e JS embutidos ou em arquivos ao lado), com comentários `<!-- placeholder -->` onde o usuário precisa preencher dados reais.
