---
title: "Fonte chaveada não liga: por onde começar o diagnóstico (sem trocar peça no achismo)"
description: "Fonte chaveada não liga? Veja a ordem de diagnóstico que uso na bancada: fusível, ponte, capacitor do primário, partida do CI, chaveador e secundário — sem trocar peça no achismo."
pubDate: 2026-12-14
author: "Odirlei"
category: "Eletrônica de Bancada"
readTime: "10 min de leitura"
tags: ["fonte-chaveada", "diagnostico", "bancada"]
cover: "/images/post01-capa-compartilhamento-1200x630.jpg"
takeaways:
  - "Fusível queimado é sintoma: ache o curto (ponte, varistor, chaveador) antes de trocar e ligar."
  - "Meça a tensão no capacitor do primário: ela separa defeito de entrada de defeito de partida/controle."
  - "MOSFET queimado quase nunca morre sozinho: confira resistor de gate e snubber, ou ele queima de novo."
---

Fonte chaveada morta não se resolve trocando peça no chute. Neste guia, a ordem de diagnóstico que uso há mais de 20 anos na bancada: classificar o sintoma, inspecionar, provar o primário, a partida, o chaveador e o secundário — com um caso real de motor de cama hospitalar e um checklist para deixar na bancada.

Vale para fonte de TV, monitor, equipamento hospitalar, carregador e fonte industrial. A topologia muda, mas os blocos são quase sempre os mesmos: entrada e filtro, retificação do primário, circuito de partida e controle, chaveador, transformador, retificação do secundário e realimentação.

## Antes de tudo: segurança no primário

Fonte chaveada não é placa de baixa tensão. O primário está ligado direto à rede elétrica, e o capacitor de filtro do primário pode ficar carregado com mais de `300 V` mesmo depois de tirar da tomada.

Regras que eu não negocio na bancada:

- **Descarregue o capacitor do primário** com um resistor (nunca com chave de fenda em curto) e confirme com o multímetro que a tensão caiu.
- **Meça o primário sempre em relação ao terra do primário** (o negativo do capacitor de filtro). Usar o GND do secundário como referência no primário dá leitura errada e pode destruir o instrumento — e machucar você.
- **Use lâmpada em série** na primeira energização depois de qualquer troca. Se houver curto, a lâmpada acende forte e limita a corrente, em vez de explodir o componente novo.
- Se você não tem experiência com circuito ligado à rede, pare aqui. Nenhum reparo vale um choque.

## Passo 0 — Classifique o sintoma antes de abrir

"Não liga" pode ser três defeitos diferentes. Anote qual é o seu antes de medir qualquer coisa:

| Sintoma | O que costuma significar | Primeiro bloco a olhar |
|---|---|---|
| Morta total, sem LED, sem ruído | Sem energia no primário ou sem partida | Entrada, fusível, partida |
| Tenta partir e desarma (clique, LED pisca, "hiccup") | Proteção atuando: curto no secundário ou sobrecarga | Secundário e carga |
| Liga sem carga, cai quando conecta a carga | Fonte fraca: capacitor seco (ESR alto) ou realimentação | Filtros do secundário, feedback |
| Fusível queima na hora de ligar | Curto franco no primário | Ponte, varistor, chaveador |

Essa classificação de 30 segundos já elimina metade do chute.

## Passo 1 — Inspeção visual (2 minutos que economizam 2 horas)

Com a fonte desligada e o capacitor descarregado, olhe a placa com calma:

- Capacitor eletrolítico **estufado, vazando ou com a base levantada** — principalmente os do secundário.
- **Varistor** rachado ou escurecido (sinal de surto de rede).
- Trilha rompida, solda fria ou componente com marca de aquecimento.
- Cheiro de queimado localizado — o nariz também é instrumento de bancada.

Quantas vezes, com uma simples inspeção visual, eu já vi capacitor estufado ou mesmo o varistor estourado. Realizando apenas a troca desses componentes, a fonte voltou a funcionar — e até hoje, uns 10 anos depois, o equipamento está lá, firme e forte. É por isso que eu nunca pulo esse passo: dois minutos olhando a placa já resolvem boa parte dos casos.

A foto abaixo é da minha bancada: um motor de cama hospitalar que chegou morto, com o fusível queimado e um capacitor estufado visível na fonte. Antes de trocar qualquer peça, a inspeção já apontou onde começar o diagnóstico — o fusível queimado é o sintoma, e o próximo passo é provar, com medição, o que fez ele queimar.

![Fonte chaveada de motor de cama hospitalar na bancada, com fusível F1 queimado e capacitor eletrolítico estufado marcados](/images/fonte-chaveada-motor-cama-fusivel-capacitor.jpg)

*Fonte chaveada de um motor de cama hospitalar: à esquerda, a entrada AC com o fusível F1 e os capacitores do primário; no centro, a fonte chaveada embutida; à direita, a saída DC que alimenta a placa de relés. Foto da bancada, 14/12/2026.*

## Passo 2 — Fusível queimado: não troque e ligue

Fusível aberto é sintoma, não defeito. Se você trocar e ligar direto, vai queimar o novo — e talvez levar mais componentes junto.

Com o multímetro, **desligado da rede**, meça curto nos suspeitos clássicos do primário:

1. **Ponte retificadora** — teste os diodos; um em curto já explica o fusível.
2. **Varistor** — em curto depois de surto, ele queima o fusível para proteger o resto.
3. **Transistor chaveador (MOSFET/IGBT)** — meça dreno–fonte (ou coletor–emissor): curto aqui é causa frequente.
4. **Capacitor de filtro do primário** — curto é raro, mas acontece.

Achou o curto? Corrija a causa e só então energize — **com lâmpada em série**. Fusível queimado que *não* volta a queimar depois da troca aponta para outro caminho: NTC aberto ou ponte aberta (circuito interrompido, sem curto).

## Passo 3 — Tem tensão no capacitor do primário?

Este é o teste que separa a fonte em duas metades.

Com a fonte energizada (com cuidado e, se possível, transformador isolador), meça a tensão contínua sobre o capacitor de filtro do primário, com o negativo no terra do primário:

- Rede de `127 V`: espere algo na ordem de `150–180 V` contínuos.
- Rede de `220 V`: espere algo na ordem de `290–320 V` contínuos.

Os valores variam com a rede e com o projeto, mas a lógica é: **se não há tensão no capacitor, o defeito está antes dele** — cabo, fusível, NTC, filtro de linha, ponte. Se há tensão normal no capacitor e a fonte não parte, o defeito está **depois**: partida, controle ou chaveador.

## Passo 4 — O circuito de partida e o CI controlador

Este é, na minha experiência, o bloco que mais engana. O CI controlador precisa de uma alimentação inicial (VCC) para começar a oscilar. Quem fornece isso é um resistor de partida ligado ao primário, que carrega um capacitorzinho de VCC.

Os defeitos clássicos aqui:

- **Resistor de partida aberto ou com valor muito alterado** — o CI nunca recebe VCC e a fonte fica morta, com tensão normal no capacitor do primário.
- **Capacitor de VCC seco** — a fonte tenta partir e desarma em ciclo (o famoso "hiccup"), porque o VCC sobe, o CI parte, consome, o VCC cai e tudo recomeça.

Meça o VCC do CI com o multímetro. VCC zerado com primário energizado: siga o resistor de partida. VCC oscilando: desconfie do capacitor de VCC e de curto no secundário (próximo passo).

## Passo 5 — Chaveador e snubber

Se o CI tem VCC e mesmo assim não há chaveamento, olhe o transistor chaveador:

- **MOSFET em curto** dreno–fonte: troca obrigatória — mas não pare aí.
- **Resistor de gate** aberto ou alterado: o MOSFET novo vai trabalhar mal e queimar de novo.
- **Circuito snubber** (diodo + resistor + capacitor que protege o chaveador): componente aberto ou alterado faz o MOSFET morrer em pouco tempo, às vezes na primeira energização.

Regra de bancada: **MOSFET queimado quase nunca morre sozinho.** Antes de trocar, verifique gate e snubber. Senão você está comprando o mesmo defeito duas vezes.

## Passo 6 — Secundário: diodos, capacitores e a carga

Do lado do secundário, os suspeitos são outros:

1. **Diodos retificadores em curto** — a fonte entra em proteção e fica no "hiccup". Teste os diodos com a fonte desligada.
2. **Capacitores de saída com ESR alto** — a fonte liga sem carga, mas a tensão cai ou fica com ripple alto quando a carga entra. Capacitor "bom" no teste de capacitância pode estar péssimo em ESR.
3. **Curto na carga** — às vezes a fonte está boa e quem está em curto é a placa que ela alimenta. Desconecte a carga e teste a fonte sozinha (com uma carga resistiva leve, se o projeto exigir carga mínima).

Dica prática: meça a resistência das saídas com o equipamento desligado. Saída com resistência perto de zero merece investigação antes de qualquer energização.

## Passo 7 — Realimentação (optoacoplador e TL431)

Se a fonte parte, mas a tensão de saída está alta demais, baixa demais ou instável, o problema pode estar no laço de realimentação: optoacoplador cansado, TL431 defeituoso ou divisor resistivo alterado.

Aqui o sintoma ajuda: **tensão de saída subindo sem controle é defeito de feedback e é perigoso para a carga** — desligue e investigue antes de conectar qualquer placa cara na saída.

## Resumo: a ordem que eu sigo na bancada

1. Classifico o sintoma (morta, hiccup, cai com carga, fusível queima).
2. Inspeção visual e descarga do capacitor do primário.
3. Fusível: se queimado, procuro o curto antes de trocar.
4. Meço a tensão no capacitor do primário — separa entrada de controle.
5. Meço o VCC do CI — partida e capacitor de VCC.
6. Testo chaveador, resistor de gate e snubber juntos.
7. No secundário: diodos, ESR dos capacitores e curto na carga.
8. Saída instável ou fora do valor: realimentação.

Cada passo elimina um bloco. Quando o defeito aparece, ele aparece **provado por medição** — não por palpite.

## Erros que fazem a fonte queimar de novo

- Trocar o fusível sem achar o curto.
- Trocar o MOSFET sem verificar gate e snubber.
- Colocar capacitor de saída com tensão de trabalho menor que a original.
- Ignorar o ESR e confiar só no teste de capacitância.
- Energizar sem lâmpada em série depois do reparo.
- Medir o primário usando o GND do secundário como referência.

## E agora?

Se você chegou até aqui com a fonte ainda morta, anote em qual passo o comportamento fugiu do esperado — é essa anotação que transforma "não liga" em diagnóstico.

Nos próximos guias eu vou detalhar dois testes que aparecem o tempo todo neste processo: **como testar capacitor eletrolítico de verdade (capacitância x ESR)** e **como testar MOSFET com multímetro, passo a passo**.

---

### Checklist rápido (para imprimir e deixar na bancada)

- [ ] Sintoma classificado: morta / hiccup / cai com carga / fusível queima
- [ ] Capacitor do primário descarregado e confirmado com multímetro
- [ ] Inspeção visual feita (capacitores, varistor, trilhas, soldas)
- [ ] Fusível testado; se queimado, curto localizado antes da troca
- [ ] Tensão no capacitor do primário medida (referência: terra do primário)
- [ ] VCC do CI medido (partida e capacitor de VCC)
- [ ] Chaveador, resistor de gate e snubber testados juntos
- [ ] Diodos do secundário testados; ESR dos capacitores de saída verificado
- [ ] Carga desconectada e testada separadamente
- [ ] Primeira energização após reparo com lâmpada em série

---

**Ferramenta de bancada:** antes de trocar um resistor de partida ou de gate, confira o valor e a potência com a [calculadora de resistores do Corrente de Ideias](/calculadoras/resistor) — código de cores e dissipação segura em segundos.

**Continue na bancada:** [Resistor queimado na placa: por que ele abre de novo se você só trocar o componente](/artigos/resistor-queimado-potencia) — o mesmo raciocínio vale para resistor de partida e de gate: trocar sem achar a causa é comprar o defeito de novo.
