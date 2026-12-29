---
title: "Como testar capacitor eletrolítico de verdade: capacitância não conta a história toda"
description: "Capacitor com capacitância aparentemente boa pode estar seco: entenda o ESR, os sintomas na placa e a ordem de teste que uso na bancada para condenar ou absolver um eletrolítico — sem trocar peça no achismo."
pubDate: 2026-12-29
category: "Eletrônica de Bancada"
readTime: "7 min de leitura"
author: "Odirlei"
tags: ["capacitor-eletrolitico", "esr", "diagnostico", "bancada"]
takeaways:
  - "Capacitância dentro da tolerância não absolve: capacitor seco mede µF quase normal com ESR alto demais."
  - "Não existe número universal de ESR bom: julgue pelo datasheet da série ou comparando com um capacitor novo idêntico."
  - "A prova final é no circuito: troque por equivalente low-ESR correto e confira tensão sob carga, ripple e aquecimento."
---

Tem um teste que engana muito técnico: o capacitor de 1000 µF mede 980 µF no multímetro, o técnico declara “está bom” — e a fonte continua caindo quando a carga entra. O capacitor não estava bom. Ele estava **seco**: a capacitância quase normal, mas o ESR (*Equivalent Series Resistance*, a resistência série equivalente — a resistência interna do capacitor) alto demais para o trabalho que ele faz na placa.

Neste guia eu mostro como eu separo capacitor bom de capacitor condenado na bancada: inspeção, capacitância, ESR e a prova final no circuito. É o complemento direto do diagnóstico de fonte chaveada: lá, capacitor de saída seco é um dos defeitos que mais aparecem.

## O que é ESR, sem enrolação

Um capacitor eletrolítico real não é só capacitância. Por dentro, ele se comporta como um capacitor ideal em série com uma resistência pequena — a **ESR** (*Equivalent Series Resistance*, resistência série equivalente). Essa resistência vem do eletrólito, das conexões internas e das placas.

Em circuito de baixa frequência, um ESR um pouco alto passa despercebido. Mas na saída de uma fonte chaveada, o capacitor trabalha com corrente de ripple em alta frequência, o tempo todo. Com ESR alto:

- a tensão de saída ganha **ripple** (ondulação) acima do normal;
- o capacitor **esquenta** com a própria corrente de ripple;
- a fonte pode **cair sob carga**, resetar a placa ou entrar em proteção;
- e o aquecimento acelera a secagem do eletrólito — o defeito se alimenta sozinho.

É por isso que “capacitância ok” não absolve ninguém. São dois testes diferentes, e o segundo é o que pega o capacitor seco.

## Sintomas que apontam para capacitor seco

Antes de medir, o sintoma já levanta a suspeita:

- fonte liga sem carga, mas a tensão **cai ou fica instável** quando a carga entra;
- ripple alto na saída (visível no osciloscópio, se você tiver um);
- capacitor **quente** ao toque depois de alguns minutos de funcionamento;
- equipamento que reseta, trava ou desliga de forma intermitente;
- capacitor **estufado, vazando ou com a base levantada** — esse nem precisa medir: já está condenado.

Estufado é o estágio final. O capacitor seco que ainda não estufou é o que o teste de ESR existe para pegar.

## Segurança e preparo (30 segundos que evitam prejuízo)

- **Descarregue o capacitor** antes de medir — principalmente os do primário de fonte, que podem guardar centenas de volts. Use um resistor, nunca curto com chave de fenda, e confirme com o multímetro.
- **Meça fora do circuito**, ou levante pelo menos um terminal. Dentro da placa, capacitores em paralelo e outros caminhos de baixa impedância mascaram a leitura — você mede o circuito, não o capacitor.
- Anote os dados da carcaça: capacitância, tensão, temperatura (85 °C ou 105 °C) e, se houver, a série. É com isso que você vai comparar o resultado — e escolher o substituto, se precisar.

## Passo 1 — Capacitância: o teste que condena rápido, mas não absolve

Com o multímetro na função capacitância (ou um medidor LCR), meça o capacitor descarregado e fora do circuito.

Como interpretar:

- Eletrolíticos comuns têm tolerância larga, tipicamente **±20%** (confira a marcação ou o datasheet da série). Um 1000 µF medindo entre 800 e 1200 µF está dentro do esperado.
- **Muito abaixo** do nominal — por exemplo, 1000 µF medindo 400 µF — é condenação direta. Nem precisa seguir o teste.
- **Dentro da tolerância não significa bom.** Significa apenas que a capacitância sobreviveu. O ESR pode estar péssimo mesmo assim, e é ele que decide em fonte chaveada.

Guarde o número medido: ele entra no julgamento final, junto com o ESR.

## Passo 2 — ESR: o teste que pega o capacitor seco

Com um medidor de ESR ou LCR, meça o capacitor fora do circuito, nos mesmos terminais, com o instrumento zerado/calibrado conforme o manual dele.

Aqui vai a parte que muita tabela da internet esconde: **não existe um número universal de “ESR bom”**. O ESR esperado depende da capacitância, da tensão nominal, da série (capacitor comum x *low-ESR*), da temperatura e da frequência de medição. Um capacitor de 100 µF e um de 4700 µF vivem em mundos diferentes de ESR — comparar os dois com a mesma régua é achismo.

O jeito certo de julgar, na ordem:

1. **Datasheet da série**: fabricantes especificam o ESR máximo (ou a impedância) em condições definidas — para séries de fonte chaveada, comumente a 100 kHz e 20 °C. Medido muito acima do especificado, está condenado.
2. **Comparação com um capacitor novo idêntico**: mesma capacitância, tensão, temperatura e série (ou equivalente *low-ESR*), medido no mesmo instrumento e na mesma temperatura. Se o suspeito mede **várias vezes** o ESR do novo, não há dúvida.
3. **Comparação com os “irmãos” da placa**: capacitores iguais, na mesma função, devem medir parecido. Um deles destoando muito dos outros é o suspeito — troque e prove no circuito (passo 3).

Dois cuidados de medição: ESR muda com a temperatura (capacitor frio mede pior que morno), e medir dentro do circuito, mesmo com medidor “in-circuit”, só vale como triagem — paralelo e semicondutores em volta podem mentir para você.

> Uma vez comprei um amplificador usado que fazia muito chiado e não emitia som, só chiado. Abri para verificar e, visualmente, não havia problema nenhum. Mas quando comecei a realizar as medições, verifiquei que alguns capacitores eletrolíticos estavam com problema. Depois da substituição, o som voltou — e aí sim pude conectar a minha guitarra.

## Passo 3 — A prova final é no circuito

Medição boa condena, mas quem confirma o diagnóstico é o comportamento da placa:

1. Troque o capacitor suspeito por um **equivalente correto**: mesma capacitância, tensão **igual ou maior**, mesma faixa de temperatura (105 °C onde o original era 105 °C) e série *low-ESR* quando o circuito é saída de fonte chaveada. Capacitor genérico em saída de fonte chaveada dura pouco e pode voltar com o mesmo defeito.
2. Respeite a **polaridade** e as dimensões — capacitor apertado contra componente quente envelhece rápido.
3. Energize com lâmpada em série na primeira vez, como em qualquer reparo de fonte.
4. Confira o sintoma original: tensão sob carga estável, ripple de volta ao normal, capacitor sem aquecer além do esperado.

Se o sintoma some com a troca, o diagnóstico está provado. Se continua, o capacitor era inocente (ou não era o único culpado) — volte ao diagnóstico por blocos: diodos do secundário, curto na carga e realimentação são os próximos suspeitos.

> Normalmente uso medidor da Minipa mesmo, o mais simples, sem frescura. Meu critério é mais rígido que os ±20% de fábrica: se a capacitância desviar uns 5 a 10% do nominal, eu já jogo fora — mas isso depende do circuito e do equipamento. Se for equipamento médico, então, ele precisa ser o mais fiel possível.

## Tabela de decisão rápida

| Capacitância | ESR | Visual | Veredito |
|---|---|---|---|
| Muito abaixo do nominal | — | qualquer | Trocar |
| Dentro da tolerância | Várias vezes acima do datasheet ou do capacitor novo igual | normal | Trocar — é o seco clássico |
| Dentro da tolerância | Compatível com datasheet/novo | normal | Absolvido; procure o defeito em outro bloco |
| qualquer | qualquer | estufado, vazando, base levantada | Trocar sem medir |
| Dentro da tolerância | Compatível | normal, mas ripple continua alto | Investigar diodo, carga e realimentação |

## Erros que fazem o teste mentir

- Medir capacitância e declarar o capacitor bom sem olhar o ESR.
- Medir dentro do circuito e esquecer os capacitores em paralelo.
- Medir capacitor ainda carregado (risco para você e para o instrumento).
- Comparar ESR com tabela genérica da internet, sem considerar capacitância, série e temperatura.
- Trocar por capacitor de tensão menor ou temperatura inferior à do original.
- Colocar capacitor comum onde o projeto pede *low-ESR* — funciona um tempo, depois volta o defeito.

## E agora?

Da próxima vez que uma fonte “ligar mas não segurar a carga”, resista à troca de peças no chute: tire o capacitor de saída, meça capacitância **e** ESR, compare com o datasheet ou com um novo igual, e só então condene. É um teste de dois minutos que separa diagnóstico de adivinhação.

Este guia nasceu do passo 6 do meu diagnóstico de fonte chaveada — se a sua fonte nem parte, comece por lá: [Fonte chaveada não liga: por onde começar o diagnóstico](/artigos/fonte-chaveada-nao-liga-diagnostico).

---

Antes de trocar qualquer resistor de partida ou de gate que você encontrar no caminho, confira valor e potência na [calculadora de resistores](/calculadoras/resistor) — e se o resistor estiver carbonizado, o guia [Resistor queimado na placa](/artigos/resistor-queimado-potencia) mostra como achar quem matou ele.

### Checklist rápido (para imprimir e deixar na bancada)

- [ ] Capacitor descarregado e confirmado com multímetro
- [ ] Inspeção visual: estufado, vazamento, base levantada, aquecimento
- [ ] Dados da carcaça anotados (µF, tensão, temperatura, série)
- [ ] Medição fora do circuito ou com um terminal levantado
- [ ] Capacitância medida e comparada com a tolerância da série
- [ ] ESR medido e comparado com datasheet ou capacitor novo idêntico
- [ ] Substituto equivalente: capacitância igual, tensão ≥ original, temperatura e série corretas
- [ ] Polaridade conferida antes de soldar
- [ ] Primeira energização com lâmpada em série
- [ ] Sintoma original retestado sob carga (tensão, ripple, aquecimento)

---
