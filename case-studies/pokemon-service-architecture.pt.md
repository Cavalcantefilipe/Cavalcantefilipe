# Um simulador Pokémon dividido por responsabilidades

Projeto de laboratório com código público

Next.js na interface, Laravel na API e um serviço Node.js para simulação, com código público para examinar as decisões.

## Objetivo e contribuição

Construí a interface, a API e a integração com um motor de batalhas existente para explorar fronteiras entre serviços. A PokéAPI fornece os dados dos Pokémon; o motor de simulação é @pkmn/sim, do ecossistema Pokémon Showdown. Minha contribuição está na aplicação e na integração, não na autoria desse motor.

O projeto é um laboratório. Ele permite discutir contratos HTTP, persistência, tratamento de falhas e custo operacional sem apresentá-lo como uma plataforma de grande escala.

## Fluxo da aplicação

O navegador usa Next.js, React e TypeScript para selecionar times e apresentar a batalha. A API Laravel valida as entradas, consulta dados, orquestra a chamada ao simulador e persiste resultados em PostgreSQL.

O serviço Node.js executa o motor de batalha e devolve o resultado e os eventos. Assim, o navegador apresenta o estado, enquanto a lógica principal de simulação fica no serviço dedicado. A descrição anterior de lógica toda no cliente não representava essa arquitetura.

## Decisões e custo da separação

A separação permite reutilizar um motor do ecossistema Node.js mantendo a persistência e a API em Laravel. O custo é ter mais de um deploy, contratos entre serviços e falhas de rede para tratar. Para um produto menor, um único serviço poderia ser uma escolha mais simples.

O código contém validação do tamanho dos times, timeouts nas chamadas HTTP e autenticação interna condicionada à configuração de um token. A existência do middleware não prova que a variável está configurada em todos os ambientes.

Os testes de integração que merecem atenção são: time vazio ou inválido, simulador indisponível, resposta inesperada, repetição de uma escolha e perda de estado após reinício. São cenários de revisão, não uma afirmação de que todos já têm cobertura automatizada.

## Evidência pública

Os três repositórios abaixo permitem acompanhar a implementação da interface, da orquestração e da simulação. O projeto demonstra integração entre tecnologias, sem alegações de redução de custo, escala ou disponibilidade que não tenham sido medidas.

## Referências e evidências

- [Frontend: Next.js / TypeScript](https://github.com/Cavalcantefilipe/MyFrankstein-React)
- [API: Laravel](https://github.com/Cavalcantefilipe/myFranksteinBackEnd)
- [Simulation: Node.js](https://github.com/Cavalcantefilipe/MyPokemonBattleSimulate)
- [Demo](https://filipelab.com/pokemon-battle)
