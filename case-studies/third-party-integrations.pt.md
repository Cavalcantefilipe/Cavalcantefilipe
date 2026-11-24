# Tecnologia atualizada não basta para uma integração segura

Cenário sintético de desenvolvimento seguro

Um cenário didático sobre confiança em componentes terceiros, renderização de conteúdo e testes que vão além do caminho feliz.

## O problema de engenharia

Uma aplicação usa um framework atual e dependências atualizadas. Para exibir avisos, integra um componente de um fornecedor. A API responde e a interface funciona: o teste funcional passa. Ainda assim, um campo externo pode atravessar a integração e ser interpretado como HTML em vez de texto.

Atualizar dependências continua sendo necessário. A atualização, porém, não decide quais dados são confiáveis, quais permissões uma integração recebe ou como um valor será renderizado. Essas decisões pertencem ao desenho e à implementação da aplicação.

Este cenário é fictício, inspirado em aprendizados de pesquisa autorizada. Não reproduz código de fornecedor, ativos, parâmetros, credenciais ou a sequência de exploração de um sistema real.

## Onde a confiança muda

O fluxo didático é: resposta de um serviço de avisos → validação do contrato → componente visual → DOM. Um campo message é texto para o produto; não precisa aceitar formatação livre. Interpretá-lo como HTML cria uma capacidade que o requisito não pediu.

A revisão precisa seguir o valor até quem realmente o renderiza. O componente principal pode usar interpolação segura enquanto um SDK, wrapper ou plugin faz outra coisa. O nome do framework, sozinho, não comprova a segurança desse caminho.

## Decisão e exemplo mínimo

Neste exemplo, o contrato aceita apenas uma mensagem textual com tamanho limitado. O renderer usa textContent. O objeto recebido não é mesclado em configurações privilegiadas. A validação de tipo organiza o contrato; é a escolha de renderização que impede interpretar o conteúdo como markup.

Se o requisito exigir HTML, isso passa a ser outra decisão de produto e segurança: definir um subconjunto permitido e usar sanitização apropriada. O exemplo abaixo deliberadamente aceita apenas texto.

## O que testar antes de integrar

Controle positivo: uma mensagem comum deve aparecer. Entrada com marcação deve aparecer literalmente, sem criar elementos. Objeto malformado, campo ausente e mensagem acima do limite devem produzir erro controlado, mantendo intacto o conteúdo já exibido.

Além do renderer, a integração precisa de testes para indisponibilidade, resposta inesperada, configuração de produção e atualizações do fornecedor. Um status HTTP de sucesso não demonstra que o conteúdo recebido é seguro.

O exemplo executável e seus testes de contrato estão no repositório do perfil. Eles cobrem o exemplo sintético, não certificam uma aplicação real nem demonstram a correção de um fornecedor.

## Escolhas para a operação

Inventarie scripts e seus responsáveis. Avalie se a integração precisa executar dentro da página principal ou pode funcionar isolada, com permissões limitadas. Tenha uma forma de desativá-la e uma rotina para revisar mudanças.

SRI verifica se o recurso corresponde ao hash esperado; não corrige a lógica de uma versão vulnerável. CSP é uma camada adicional e precisa ser compatível com os fluxos da aplicação. Nenhuma das duas substitui a revisão do caminho dos dados.

## Exemplo

```typescript
export function parseNotice(input: unknown): string {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('Invalid notice');
  }
  const message = (input as Record<string, unknown>).message;
  if (typeof message !== 'string' || message.length > 500) {
    throw new TypeError('Invalid message');
  }
  return message;
}

export function renderNotice(target: HTMLElement, input: unknown): void {
  target.textContent = parseNotice(input);
}
```

## Referências e evidências

- [OWASP: Third Party JavaScript Management](https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html)
- [OWASP: DOM based XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [MDN: Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity)
- [Runnable example / Exemplo executável](https://github.com/Cavalcantefilipe/Cavalcantefilipe/tree/main/examples/third-party-notice)
