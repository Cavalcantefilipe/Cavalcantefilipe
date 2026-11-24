# TEM AQUI com autenticação e sessão no desenho do produto

Produto próprio em produção

Uma loja de afiliados com Go, Next.js e PostgreSQL: controles concretos no backend e na integração com o navegador.

## Produto e responsabilidade

Construí uma vitrine de afiliados com painel administrativo e encurtador de links próprio. O backend usa Go, chi, pgx e sqlc; o frontend usa Next.js e TypeScript. O projeto reúne produto, persistência, autenticação e operação.

A vitrine é pública. A administração tem uma fronteira diferente: publicar e editar conteúdo exige uma sessão válida. Descrever essa separação é mais útil do que afirmar que o produto é seguro apenas por usar uma stack moderna.

## Decisões implementadas

Usei Argon2id para hashing de senhas, com salt e parâmetros incorporados ao hash. Senhas e tokens de sessão têm tratamentos distintos: o token da sessão é aleatório e o banco recebe seu hash, não o valor apresentado pelo navegador.

As sessões têm expiração e revogação. O backend valida a sessão nas operações protegidas. A integração usa uma origem pública compartilhada entre frontend e API, com cookies same-origin, verificações de CSRF e uma Content Security Policy.

Usei consultas com pgx e sqlc e logs estruturados. Esses controles têm funções específicas; nenhum deles, isoladamente, comprova ausência de vulnerabilidades.

## Evidência e testes existentes

O repositório contém testes para hash e verificação de senha, armazenamento do hash do token, expiração e destruição de sessão. Há cenários para sessão ausente ou inválida e para requisições de alteração sem o cabeçalho esperado de CSRF ou com origem incorreta.

Também existem testes de limites por IP e reposição de capacidade. Essa descrição resulta da leitura do código e dos testes; não representa uma execução nova de toda a suíte nem uma auditoria independente do ambiente em produção.

## Limites e evolução

O código do produto permanece privado. Este caso publica decisões e comportamento em alto nível, sem dados de clientes, segredos ou configuração operacional. Não atribuo ganhos de conversão ou receita sem medição.

O próximo passo técnico é acompanhar esses controles a cada mudança no fluxo de autenticação e nas integrações. Cookies, CSRF, autorização e renderização continuam exigindo revisão mesmo quando framework e dependências estão atualizados.

## Referências e evidências

- [TEM AQUI Achadinhos](https://temaquiachadinhos.com.br)
