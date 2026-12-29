---
title: "Resistor queimado na placa: por que ele abre de novo se você só trocar o componente"
description: "Aprenda a diagnosticar a causa raiz de resistores carbonizados na bancada, calcular a dissipação térmica real e escolher entre filme de carbono, filme metálico e fio."
pubDate: 2026-12-06
category: "Eletrônica de Bancada"
readTime: "4 min de leitura"
author: "Odirlei"
tags: ["resistores", "diagnostico", "bancada"]
takeaways:
  - "Resistor queimado quase sempre é sintoma: meça a linha a jusante antes de trocar a peça."
  - "Dimensione a potência para pelo menos o dobro da dissipada real no circuito."
  - "Se as faixas carbonizaram, confirme o valor por esquema/boardview, canal simétrico ou raspagem — nunca por chute."
---

Um dos erros que eu mais vejo na bancada de manutenção é abrir um equipamento, bater o olho em um resistor torrado, ler as faixas que sobraram, soldar um novo do mesmo valor ôhmico e ligar na tomada. Resultado: fumaça em três segundos e retrabalho.

Na minha prática de bancada, eu aprendi que **um resistor raramente morre de velhice**. Quando ele carboniza ou abre, quase sempre está atuando como o elo mais fraco de uma falha em cadeia — ou foi subdimensionado para a dissipação térmica real daquele estágio.

## 1. Antes de trocar: ache quem matou o resistor

Resistores em linha de alimentação (resistores de partida em fontes chaveadas, resistores de *gate* ou limitadores de corrente em trilhas de baixa tensão) queimam porque algo depois deles entrou em curto.

Antes de energizar a placa com um componente novo:

- **Meça a linha após o resistor em relação ao terra (GND):** Use o multímetro na escala de continuidade ou resistência baixa. Se houver curto franco, verifique diodos retificadores, capacitores cerâmicos SMD rachados, reguladores lineares e transistores/MOSFETs chaveadores ligados àquela trilha.
- **Inspecione o circuito de *snubber* e partida:** Em fontes chaveadas, se o CI oscilador ou o MOSFET principal entrar em curto entre Dreno e Source, a corrente de pico atravessa o resistor de *sense* (geralmente de valor muito baixo, abaixo de `1 Ω`) e o destrói instantaneamente.

Se o resistor queimado é de partida ou de *gate* numa fonte chaveada, a ordem completa de diagnóstico que eu sigo está no guia [Fonte chaveada não liga: por onde começar o diagnóstico](/artigos/fonte-chaveada-nao-liga-diagnostico) — o Passo 4 cobre exatamente a partida e o VCC do CI.

## 2. Como descobrir o valor quando a tinta carbonizou

Quando o calor apaga as faixas centrais do componente, você tem três caminhos na bancada antes de sair chutando valores:

1. **Esquema elétrico ou *boardview*:** Sempre a primeira opção para confirmar valor nominal e potência original.
2. **Comparação com canais simétricos:** Em placas de áudio, fontes multicanal ou drivers de potência, compare com o circuito idêntico ao lado.
3. **Raspagem cuidadosa do verniz:** Se o resistor apenas abriu internamente sem virar carvão por completo, raspe levemente a camada externa no centro e meça com uma ponta do multímetro no terminal intacto e a outra no núcleo resistivo exposto — multiplique o valor encontrado por dois para ter uma estimativa próxima do original.

Se as faixas ainda estiverem visíveis, eu jogo as cores na [Calculadora de Código de Cores e Potência](/calculadoras/resistor) para confirmar o valor exato e verificar a margem térmica antes de abrir a gaveta de componentes.

## 3. O erro invisível: potência nominal vs. potência na bancada

Eu vejo muitos técnicos conferirem apenas a resistência em Ohms (`Ω`) e ignorarem o tamanho físico do corpo do resistor. Um resistor comum de `1/4 W` (`0,25 W`) suporta no máximo essa dissipação em temperatura ambiente ideal — dentro de um gabinete fechado e quente, o limite seguro cai pela metade.

Pela Lei de Joule, a potência dissipada no componente cresce com o **quadrado** da tensão ou da corrente:

```text
P = V²/R = I²·R
```

Se você medir `12 V` de queda em cima de um resistor de `330 Ω`, a potência dissipada será de `0,43 W`. Se você colocar ali um resistor comum de `1/4 W` (`0,25 W`), ele vai superaquecer, escurecer a placa de fenolite/fibra e abrir novamente em poucos dias.

> **Regra de ouro da bancada:** eu sempre dimensiono a potência do resistor de reposição para pelo menos **o dobro da potência dissipada calculada** no circuito. Se a conta der `0,40 W`, instale um resistor de `1 W`.

Eu uso os campos de **Tensão (V)** ou **Corrente (mA)** na [Calculadora de Resistores do Corrente de Ideias](/calculadoras/resistor) para simular a dissipação exata do seu circuito e receber o alerta de wattagem segura.

## 4. Filme de carbono, filme metálico ou fio: qual usar?

Não basta acertar os Ohms e os Watts; o material construtivo muda o comportamento do circuito sob estresse:

- **Filme de Carbono (cor bege):** Uso geral em sinais de baixa potência e polarização. Tem maior tolerância (`±5%`) e sofre mais variação térmica. Evite em circuitos de precisão ou fontes críticas.
- **Filme Metálico (geralmente azul):** Maior estabilidade térmica, baixo ruído e tolerância precisa (`±1%`). Ideal para estágios de áudio, instrumentação, sensores e malhas de realimentação (*feedback*) de fontes.
- **Fio (*Wirewound*) ou Óxido Metálico (corpos maiores, cinza/verde):** Projetados para suportar surtos de corrente e altas temperaturas (`2 W`, `5 W` ou mais). Atenção: resistores de fio possuem indutância parasita — nunca os utilize em circuitos de alta frequência ou RF.
