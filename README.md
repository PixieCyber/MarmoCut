<div align="center">

<img src="assets/banner.svg" alt="MarmoCut - plano de corte para chapas de pedra" width="100%" />

<br/>

**Otimizador de plano de corte para marmorarias.**

<em>Transformando chapas em peças e peças em menos desperdício.</em>

<br/><br/>

![Status](https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-1e1b4b?style=for-the-badge&labelColor=4b5563)
![Sprint](https://img.shields.io/badge/SPRINTS-0%20A%206%20CONCLU%C3%8DDAS-1e1b4b?style=for-the-badge&labelColor=4b5563)
![React](https://img.shields.io/badge/REACT-1e1b4b?style=for-the-badge&logo=react&logoColor=a78bfa&labelColor=4b5563)
![Vite](https://img.shields.io/badge/VITE-1e1b4b?style=for-the-badge&logo=vite&logoColor=a78bfa&labelColor=4b5563)

<br/>

[![O problema](https://img.shields.io/badge/O%20problema-8b5cf6?style=flat-square)](#o-problema)
[![Como funciona](https://img.shields.io/badge/Como%20funciona-8b5cf6?style=flat-square)](#como-vai-funcionar)
[![Funcionalidades](https://img.shields.io/badge/Funcionalidades-8b5cf6?style=flat-square)](#funcionalidades)
[![Roadmap](https://img.shields.io/badge/Roadmap-8b5cf6?style=flat-square)](#roadmap)
[![Stack](https://img.shields.io/badge/Stack-8b5cf6?style=flat-square)](#tecnologias)
[![Rodar](https://img.shields.io/badge/Rodar-8b5cf6?style=flat-square)](#como-rodar-localmente)

<img src="assets/divider.svg" alt="" width="100%" />

</div>

## O problema

Em uma marmoraria, cada chapa custa caro, e a forma como as peças são distribuídas nela define quanto material é desperdiçado. Fazer esse encaixe no papel ou "de cabeça" é lento e costuma deixar sobras que ninguém consegue reaproveitar.

O MarmoCut recebe o tamanho da chapa e a lista de peças, calcula como encaixar tudo no menor número de chapas, mostra o plano de corte na tela, informa o aproveitamento e o custo, e gera o material para imprimir.

> **Status:** em desenvolvimento. Sprints 0 (fundação), 1 (motor de corte), 2 (MVP visual), 3 (projetos salvos), 4 (integração com o MarmorePro), 5 (recursos de marmoraria, feita no MarmorePro: sobras, estoque permanente de sobras, chapas de tamanhos diferentes, veio, recortes, acabamento, cotas e ajuste manual das peças) e 6 (relatório em PDF, etiquetas das peças e custo das chapas, também no MarmorePro) concluídas; a próxima é a Sprint 7 (orçamento e nuvem).

**Demo:** [marmo-cut.vercel.app](https://marmo-cut.vercel.app)

<img src="assets/divider.svg" alt="" width="100%" />

## Como vai funcionar

1. **Cadastrar a chapa:** largura, altura, preço por m², espessura do disco de corte e margem de refilo.
2. **Cadastrar as peças:** nome, largura, altura, quantidade e se a peça pode ser girada 90° (desmarcada quando precisa seguir o sentido do veio da pedra).
3. **Ver o plano de corte:** o app posiciona as peças em uma ou mais chapas, mostra as sobras e calcula o aproveitamento.
4. **Usar o resultado:** imprimir em PDF, exportar em CSV e conferir o custo das chapas.

### Algoritmo planejado

O otimizador usará **corte em guilhotina**, o tipo de corte que uma serra de ponte faz: sempre uma linha reta de ponta a ponta do pedaço de chapa que está sendo cortado.

- Manter uma lista de retângulos livres em cada chapa e dividi-los a cada peça posicionada.
- Descontar a espessura do disco (_kerf_) de cada corte e a margem de refilo das bordas.
- Testar várias estratégias de ordenação, encaixe e divisão, e ficar com a melhor.
- Critério de escolha: **1)** menor número de chapas; **2)** maior sobra única reaproveitável.
- Avisar quando uma peça não couber na chapa, sem travar o resto do plano.

<img src="assets/divider.svg" alt="" width="100%" />

## Funcionalidades

### Implementadas

- [x] Projeto React + Vite criado
- [x] Repositório no GitHub
- [x] Deploy na Vercel
- [x] Otimização automática de corte (guilhotina), com disco, refilo e rotação opcional por peça
- [x] Vários algoritmos de otimização, com comparação para ficar com o melhor resultado
- [x] Testes automáticos do algoritmo
- [x] Cadastro de chapa (medidas, preço por m², disco e refilo)
- [x] Lista de peças com quantidade e rotação opcional por peça
- [x] Plano de corte visual em SVG, com uma aba por chapa
- [x] Exibição das sobras reaproveitáveis
- [x] Aproveitamento por chapa e total, e área das peças
- [x] Custo das chapas inteiras e do material aproveitado
- [x] Escolha e comparação de algoritmos na tela
- [x] Impressão em PDF com cabeçalho do pedido e lista completa das peças, e exportação em CSV
- [x] Projetos salvos no navegador (criar, abrir, duplicar e excluir), com salvamento automático
- [x] Dados do pedido (cliente, número, data, prazo e observações)
- [x] Backup: baixar e restaurar os projetos em arquivo
- [x] Importação da lista de peças por CSV

### Planejadas

- [ ] Cálculo automático do comprimento de corte e do comprimento das bordas
- [ ] Cadastro de clientes e de materiais
- [x] Integração com o MarmorePro: o motor de corte vira um módulo do sistema de orçamentos (reescrito em TypeScript, com testes)
- [x] Planos de corte salvos e vinculados ao orçamento e ao cliente do MarmorePro, com lista "Planos de corte" no menu
- [x] Lista de peças importada automaticamente do orçamento do cliente (a lista continua editável e também aceita peças adicionadas manualmente)
- [ ] Plano de corte alimentando o orçamento (quantidade de chapas e custo do material)
- [ ] Várias chapas de tamanhos diferentes no mesmo plano, incluindo chapas quebradas e sobras de outros trabalhos (cada uma com suas próprias medidas)
- [ ] Estoque de sobras reaproveitáveis
- [ ] Cotas nas peças e lista de cortes na ordem de execução
- [ ] Edição manual do plano de corte: arrastar peças, girar 90°, fixar peças no lugar e deixar o algoritmo encaixar o resto
- [ ] Avisos de peça fora da chapa ou sobreposta a outra
- [ ] Acabamento de bordas por lado da peça (por exemplo, borda polida ou reta)
- [ ] Informações do pedido (cliente, pedido, material, data e prazo)
- [ ] Importação da lista de peças por Excel (.xlsx)
- [ ] Salvar e reutilizar a lista de peças e os parâmetros de corte
- [ ] Sentido do veio por peça e por chapa
- [ ] Vários materiais e espessuras (granito, mármore, quartzo)
- [ ] Recortes de cuba e cooktop
- [ ] Orçamento em PDF com a logo da marmoraria
- [ ] Etiquetas para identificar as peças cortadas
- [ ] Relatório completo em PDF (plano, lista de peças, áreas, cortes, bordas e custos)
- [ ] Orçamento com mão de obra e preço por m²
- [ ] Uso no celular e no tablet, com opção de instalar como app (PWA)
- [ ] Login e dados na nuvem

<img src="assets/divider.svg" alt="" width="100%" />

## Roadmap

O projeto é organizado em sprints (Scrum).

| Sprint | Objetivo | Entregas | Status |
| :---: | --- | --- | :---: |
| 0 | Fundação | Projeto React + Vite, repositório no GitHub, deploy na Vercel | Concluída |
| 1 | Motor de corte | Algoritmo de guilhotina, disco e refilo, rotação opcional, testes, vários algoritmos | Concluída |
| 2 | MVP visual | Formulário, plano em SVG, custos, CSV e impressão em PDF | Concluída |
| 3 | Projetos salvos | Projetos salvos no navegador, dados do pedido, backup, importação de peças por CSV, lista de peças no PDF | Concluída |
| 4 | MarmorePro | Integração com o MarmorePro, plano de corte vinculado ao orçamento e ao cliente, peças importadas do orçamento. Importação de peças por Excel segue planejada | Concluída |
| 5 | Marmoraria | Chapas de tamanhos diferentes (inclusive quebradas e sobras), estoque de sobras, cotas, lista de cortes, recortes, acabamento de bordas, veio | Concluída no MarmorePro |
| 6 | Edição e relatórios | Edição manual do plano, relatório completo em PDF, etiquetas | Concluída no MarmorePro (edição manual veio na Sprint 5) |
| 7 | Orçamento e nuvem | Plano de corte alimentando o orçamento, mão de obra, dados na nuvem, PWA | Planejado |
| 8 | Beta | Login, testes com marmorarias reais, correções e lançamento | Planejado |

**Definition of Done:** testes passando, build sem erros, funciona no celular e publicado na Vercel.

<img src="assets/divider.svg" alt="" width="100%" />

## Tecnologias

![React](https://img.shields.io/badge/React-1e1b4b?style=for-the-badge&logo=react&logoColor=a78bfa&labelColor=4b5563)
![Vite](https://img.shields.io/badge/Vite-1e1b4b?style=for-the-badge&logo=vite&logoColor=a78bfa&labelColor=4b5563)
![ESLint](https://img.shields.io/badge/ESLint-1e1b4b?style=for-the-badge&logo=eslint&logoColor=a78bfa&labelColor=4b5563)
![JavaScript](https://img.shields.io/badge/JavaScript-1e1b4b?style=for-the-badge&logo=javascript&logoColor=a78bfa&labelColor=4b5563)
![Vercel](https://img.shields.io/badge/Vercel-1e1b4b?style=for-the-badge&logo=vercel&logoColor=a78bfa&labelColor=4b5563)

## Como rodar localmente

Requisitos: [Node.js](https://nodejs.org/) 20 ou mais novo e Git.

```bash
git clone https://github.com/PixieCyber/marmocut.git
cd marmocut
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
```

<img src="assets/divider.svg" alt="" width="100%" />

<div align="center">

**Gabrielly Santos Nunes** · Full Stack Developer em formação

[![GitHub](https://img.shields.io/badge/GITHUB-PIXIECYBER-1e1b4b?style=for-the-badge&logo=github&logoColor=white&labelColor=4b5563)](https://github.com/PixieCyber)

</div><div align="center">

<img src="assets/banner.svg" alt="MarmoCut - plano de corte para chapas de pedra" width="100%" />

<br/>

**Otimizador de plano de corte para marmorarias.**

<em>Transformando chapas em peças e peças em menos desperdício.</em>

<br/><br/>

![Status](https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-1e1b4b?style=for-the-badge&labelColor=4b5563)
![Sprint](https://img.shields.io/badge/SPRINTS-0%20A%206%20CONCLU%C3%8DDAS-1e1b4b?style=for-the-badge&labelColor=4b5563)
![React](https://img.shields.io/badge/REACT-1e1b4b?style=for-the-badge&logo=react&logoColor=a78bfa&labelColor=4b5563)
![Vite](https://img.shields.io/badge/VITE-1e1b4b?style=for-the-badge&logo=vite&logoColor=a78bfa&labelColor=4b5563)

<br/>

[![O problema](https://img.shields.io/badge/O%20problema-8b5cf6?style=flat-square)](#o-problema)
[![Como funciona](https://img.shields.io/badge/Como%20funciona-8b5cf6?style=flat-square)](#como-vai-funcionar)
[![Funcionalidades](https://img.shields.io/badge/Funcionalidades-8b5cf6?style=flat-square)](#funcionalidades)
[![Roadmap](https://img.shields.io/badge/Roadmap-8b5cf6?style=flat-square)](#roadmap)
[![Stack](https://img.shields.io/badge/Stack-8b5cf6?style=flat-square)](#tecnologias)
[![Rodar](https://img.shields.io/badge/Rodar-8b5cf6?style=flat-square)](#como-rodar-localmente)

<img src="assets/divider.svg" alt="" width="100%" />

</div>

## O problema

Em uma marmoraria, cada chapa custa caro, e a forma como as peças são distribuídas nela define quanto material é desperdiçado. Fazer esse encaixe no papel ou "de cabeça" é lento e costuma deixar sobras que ninguém consegue reaproveitar.

O MarmoCut recebe o tamanho da chapa e a lista de peças, calcula como encaixar tudo no menor número de chapas, mostra o plano de corte na tela, informa o aproveitamento e o custo, e gera o material para imprimir.

> **Status:** em desenvolvimento. Sprints 0 (fundação), 1 (motor de corte), 2 (MVP visual), 3 (projetos salvos), 4 (integração com o MarmorePro), 5 (recursos de marmoraria, feita no MarmorePro: sobras, estoque permanente de sobras, chapas de tamanhos diferentes, veio, recortes, acabamento, cotas e ajuste manual das peças) e 6 (relatório em PDF, etiquetas das peças e custo das chapas, também no MarmorePro) concluídas; a próxima é a Sprint 7 (orçamento e nuvem).

**Demo:** [marmo-cut.vercel.app](https://marmo-cut.vercel.app)

<img src="assets/divider.svg" alt="" width="100%" />

## Como vai funcionar

1. **Cadastrar a chapa:** largura, altura, preço por m², espessura do disco de corte e margem de refilo.
2. **Cadastrar as peças:** nome, largura, altura, quantidade e se a peça pode ser girada 90° (desmarcada quando precisa seguir o sentido do veio da pedra).
3. **Ver o plano de corte:** o app posiciona as peças em uma ou mais chapas, mostra as sobras e calcula o aproveitamento.
4. **Usar o resultado:** imprimir em PDF, exportar em CSV e conferir o custo das chapas.

### Algoritmo planejado

O otimizador usará **corte em guilhotina**, o tipo de corte que uma serra de ponte faz: sempre uma linha reta de ponta a ponta do pedaço de chapa que está sendo cortado.

- Manter uma lista de retângulos livres em cada chapa e dividi-los a cada peça posicionada.
- Descontar a espessura do disco (_kerf_) de cada corte e a margem de refilo das bordas.
- Testar várias estratégias de ordenação, encaixe e divisão, e ficar com a melhor.
- Critério de escolha: **1)** menor número de chapas; **2)** maior sobra única reaproveitável.
- Avisar quando uma peça não couber na chapa, sem travar o resto do plano.

<img src="assets/divider.svg" alt="" width="100%" />

## Funcionalidades

### Implementadas

- [x] Projeto React + Vite criado
- [x] Repositório no GitHub
- [x] Deploy na Vercel
- [x] Otimização automática de corte (guilhotina), com disco, refilo e rotação opcional por peça
- [x] Vários algoritmos de otimização, com comparação para ficar com o melhor resultado
- [x] Testes automáticos do algoritmo
- [x] Cadastro de chapa (medidas, preço por m², disco e refilo)
- [x] Lista de peças com quantidade e rotação opcional por peça
- [x] Plano de corte visual em SVG, com uma aba por chapa
- [x] Exibição das sobras reaproveitáveis
- [x] Aproveitamento por chapa e total, e área das peças
- [x] Custo das chapas inteiras e do material aproveitado
- [x] Escolha e comparação de algoritmos na tela
- [x] Impressão em PDF com cabeçalho do pedido e lista completa das peças, e exportação em CSV
- [x] Projetos salvos no navegador (criar, abrir, duplicar e excluir), com salvamento automático
- [x] Dados do pedido (cliente, número, data, prazo e observações)
- [x] Backup: baixar e restaurar os projetos em arquivo
- [x] Importação da lista de peças por CSV

### Planejadas

- [ ] Cálculo automático do comprimento de corte e do comprimento das bordas
- [ ] Cadastro de clientes e de materiais
- [x] Integração com o MarmorePro: o motor de corte vira um módulo do sistema de orçamentos (reescrito em TypeScript, com testes)
- [x] Planos de corte salvos e vinculados ao orçamento e ao cliente do MarmorePro, com lista "Planos de corte" no menu
- [x] Lista de peças importada automaticamente do orçamento do cliente (a lista continua editável e também aceita peças adicionadas manualmente)
- [ ] Plano de corte alimentando o orçamento (quantidade de chapas e custo do material)
- [ ] Várias chapas de tamanhos diferentes no mesmo plano, incluindo chapas quebradas e sobras de outros trabalhos (cada uma com suas próprias medidas)
- [ ] Estoque de sobras reaproveitáveis
- [ ] Cotas nas peças e lista de cortes na ordem de execução
- [ ] Edição manual do plano de corte: arrastar peças, girar 90°, fixar peças no lugar e deixar o algoritmo encaixar o resto
- [ ] Avisos de peça fora da chapa ou sobreposta a outra
- [ ] Acabamento de bordas por lado da peça (por exemplo, borda polida ou reta)
- [ ] Informações do pedido (cliente, pedido, material, data e prazo)
- [ ] Importação da lista de peças por Excel (.xlsx)
- [ ] Salvar e reutilizar a lista de peças e os parâmetros de corte
- [ ] Sentido do veio por peça e por chapa
- [ ] Vários materiais e espessuras (granito, mármore, quartzo)
- [ ] Recortes de cuba e cooktop
- [ ] Orçamento em PDF com a logo da marmoraria
- [ ] Etiquetas para identificar as peças cortadas
- [ ] Relatório completo em PDF (plano, lista de peças, áreas, cortes, bordas e custos)
- [ ] Orçamento com mão de obra e preço por m²
- [ ] Uso no celular e no tablet, com opção de instalar como app (PWA)
- [ ] Login e dados na nuvem

<img src="assets/divider.svg" alt="" width="100%" />

## Roadmap

O projeto é organizado em sprints (Scrum).

| Sprint | Objetivo | Entregas | Status |
| :---: | --- | --- | :---: |
| 0 | Fundação | Projeto React + Vite, repositório no GitHub, deploy na Vercel | Concluída |
| 1 | Motor de corte | Algoritmo de guilhotina, disco e refilo, rotação opcional, testes, vários algoritmos | Concluída |
| 2 | MVP visual | Formulário, plano em SVG, custos, CSV e impressão em PDF | Concluída |
| 3 | Projetos salvos | Projetos salvos no navegador, dados do pedido, backup, importação de peças por CSV, lista de peças no PDF | Concluída |
| 4 | MarmorePro | Integração com o MarmorePro, plano de corte vinculado ao orçamento e ao cliente, peças importadas do orçamento. Importação de peças por Excel segue planejada | Concluída |
| 5 | Marmoraria | Chapas de tamanhos diferentes (inclusive quebradas e sobras), estoque de sobras, cotas, lista de cortes, recortes, acabamento de bordas, veio | Concluída no MarmorePro |
| 6 | Edição e relatórios | Edição manual do plano, relatório completo em PDF, etiquetas | Concluída no MarmorePro (edição manual veio na Sprint 5) |
| 7 | Orçamento e nuvem | Plano de corte alimentando o orçamento, mão de obra, dados na nuvem, PWA | Planejado |
| 8 | Beta | Login, testes com marmorarias reais, correções e lançamento | Planejado |

**Definition of Done:** testes passando, build sem erros, funciona no celular e publicado na Vercel.

<img src="assets/divider.svg" alt="" width="100%" />

## Tecnologias

![React](https://img.shields.io/badge/React-1e1b4b?style=for-the-badge&logo=react&logoColor=a78bfa&labelColor=4b5563)
![Vite](https://img.shields.io/badge/Vite-1e1b4b?style=for-the-badge&logo=vite&logoColor=a78bfa&labelColor=4b5563)
![ESLint](https://img.shields.io/badge/ESLint-1e1b4b?style=for-the-badge&logo=eslint&logoColor=a78bfa&labelColor=4b5563)
![JavaScript](https://img.shields.io/badge/JavaScript-1e1b4b?style=for-the-badge&logo=javascript&logoColor=a78bfa&labelColor=4b5563)
![Vercel](https://img.shields.io/badge/Vercel-1e1b4b?style=for-the-badge&logo=vercel&logoColor=a78bfa&labelColor=4b5563)

## Como rodar localmente

Requisitos: [Node.js](https://nodejs.org/) 20 ou mais novo e Git.

```bash
git clone https://github.com/PixieCyber/marmocut.git
cd marmocut
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
```

<img src="assets/divider.svg" alt="" width="100%" />

<div align="center">

**Gabrielly Santos Nunes** · Full Stack Developer em formação

[![GitHub](https://img.shields.io/badge/GITHUB-PIXIECYBER-1e1b4b?style=for-the-badge&logo=github&logoColor=white&labelColor=4b5563)](https://github.com/PixieCyber)

</div>