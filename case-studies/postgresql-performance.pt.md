# Performance e segurança em um sistema legado

Experiência profissional na BrasilTec

Consultas PostgreSQL, correção de SQL injection e separação explícita entre resultados de produção e testes de validação.

## Contexto e contribuição

Na BrasilTec, atuei em um ERP multi-tenant e marketplace B2B com consultas legadas, integrações e necessidades de sustentação. Meu trabalho incluiu análise e reescrita de SQL, revisão de índices e configurações, e correção de uma falha de segurança em um fluxo PHP.

Este relato apresenta resultados agregados e decisões técnicas. Os nomes de tabelas, dados de clientes e detalhes operacionais internos não são necessários para explicar a contribuição.

## Mudança aplicada em produção

Uma consulta legada combinava subconsultas e geração de sequências. Reorganizei o cálculo com uma função de janela, preservando o schema. O tempo registrado para essa consulta passou de aproximadamente 470 ms para 0,18 ms.

No mesmo fluxo PHP, corrigi o tratamento de um identificador numérico que permitia SQL injection. Performance e segurança foram tratadas no mesmo trabalho de manutenção. O resultado não significa que o sistema inteiro ficou esse número de vezes mais rápido ou que toda a aplicação foi auditada.

Em outra frente de produção, o tuning de PostgreSQL levou uma consulta de polling de 653 ms para 1,9 ms. O cache hit ratio registrado foi de 98,92%. São observações de caminhos específicos, não um SLA geral.

## O que ficou em validação

Em testes para remover padrões N+1, observei até 99,7% menos consultas. Um fluxo passou de 1,21 s para 47 ms, com zero divergências na comparação de 65 mil produtos.

Esses valores pertencem à validação. Não há confirmação suficiente para apresentá-los como resultado medido em produção. A comparação de saída ajuda a verificar a equivalência naquele conjunto; não substitui validação de concorrência, casos extremos ou observação após o deploy.

## Como defender o resultado em uma revisão

Separo tempo da consulta, quantidade de consultas e latência da requisição: são métricas diferentes. Para repetir uma comparação, registro parâmetros, volume de dados, plano de execução, estado do cache e repetições. Esse é o protocolo recomendado para novas medições; os registros históricos disponíveis não incluem uma distribuição completa de percentis.

A lição é otimizar um caminho preservando seu comportamento e explicando o alcance da evidência. Não extrapolo economia financeira, aumento de receita ou melhora da experiência de todos os usuários a partir de uma consulta isolada.

## Referências e evidências

- [LinkedIn](https://www.linkedin.com/in/cavalcante-filipe/)
