# Checklist de QA e LGPD

## Conteúdo
- [ ] Nenhum placeholder `[...]` ou `[PROVA SOCIAL: ...]` restante
- [ ] Todo depoimento, número e selo tem fonte real confirmada
- [ ] Preço, prazo e garantia batem com a fonte oficial
- [ ] Um CTA principal por seção

## Técnico
- [ ] Layout testado em 375px (mobile) e 1280px (desktop)
- [ ] Formulário envia para o endpoint correto e recebe confirmação
- [ ] UTMs preservadas no envio do lead
- [ ] Imagens com `alt` e tamanho otimizado
- [ ] Carregamento inicial aceitável (verificar no PageSpeed)
- [ ] Sem erros no console do navegador

## Conformidade (LGPD)
- [ ] Checkbox de consentimento não pré-marcado
- [ ] Link para política de privacidade visível no formulário
- [ ] Política informa quais dados são coletados, finalidade e como cancelar
- [ ] Coleta limitada ao necessário para o lead
- [ ] Pixels e scripts de terceiros listados na política de privacidade
- [ ] Opção de descadastro nos e-mails enviados

## Rastreamento
- [ ] Evento de lead disparado apenas após envio bem-sucedido
- [ ] IDs de pixel configurados pelo responsável (não incluídos no código)
