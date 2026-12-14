---
title: "Resistor limitador para LED: por que LEDs em paralelo com um resistor só queimam em dominó"
description: "Como dimensionar o resistor limitador em 5 V, 12 V e 24 V, por que compartilhar um resistor entre LEDs em paralelo causa fuga térmica e quando usar um resistor por ramo."
pubDate: 2026-12-11
category: "Eletrônica de Bancada"
readTime: "5 min de leitura"
author: "Odirlei"
tags: ["leds", "resistores", "bancada"]
takeaways:
  - "LED não se liga direto na fonte: quem limita a corrente é o resistor em série, dimensionado pela queda que sobra (Vs − Vf)."
  - "LEDs em paralelo dividindo um único resistor queimam em dominó: o Vf nunca é igual entre peças e o que esquenta puxa mais corrente."
  - "Acerto de bancada: um resistor por ramo — ou LEDs em série com um resistor só — sempre validando a potência com margem de 2×."
---

Na minha bancada, ligar LED direto nos `12 V` da fonte "só pra testar" é o jeito mais rápido que eu conheço de transformar um componente de centavos em fumaça. O LED é um dispositivo de **corrente**, não de tensão: a curva dele é exponencial, então poucos décimos de volt a mais fazem a corrente disparar — e ele abre em segundos, junto com a trilha da placa.

Quem manda na corrente é o resistor limitador em série. A conta que eu uso é uma só:

```text
R = (Vs − Vf·n) / I
```

Onde `Vs` é a fonte, `Vf` a queda direta de **um** LED, `n` quantos estão em série e `I` a corrente desejada (tipicamente `20 mA` para LED comum de `5 mm`). O detalhe de bancada que todo mundo erra: `Vf` não é um número cravado no datasheet. Um vermelho pode estar entre `1,8 V` e `2,4 V` conforme o lote, a temperatura e a corrente — e é justamente esse resistor em série que absorve essa variação sem deixar a corrente sair do controle.

## Dimensionando em 5 V, 12 V e 24 V

Três casos clássicos, todos com `20 mA`:

| Fonte | LED | Vf | R exato | E24 sugerido | Potência no resistor |
|---|---|---|---|---|---|
| `5 V` | Branco (alto brilho) | `3,2 V` | `90 Ω` | `91 Ω` | `36 mW` |
| `12 V` | Vermelho difuso | `2,0 V` | `500 Ω` | `510 Ω` | `196 mW` |
| `24 V` | Vermelho difuso | `2,0 V` | `1100 Ω` | `1,1 kΩ` | `440 mW` |

Repare no padrão que eu sempre confiro: quanto maior a fonte em relação ao `Vf`, **mais potência o resistor dissipa** e mais ele precisa ser "de verdade". No caso de `24 V`, são `440 mW` concentrados num corpo de componente — com a regra de bancada do **dobro**, quem entra é um resistor de `1 W`, não o de `1/4 W` que "aguenta por pouco".

A [Calculadora de Resistor Limitador para LED](/calculadoras/led) faz essa conta para mim: devolve o valor exato, o comercial E24 mais próximo (com leve viés para cima, que reduz um pouco a corrente em vez de forçar o LED), as cores das quatro faixas e o alerta de wattagem segura.

> **Regra de ouro da bancada:** na minha bancada, o resistor limitador sai sempre para pelo menos o **dobro da potência dissipada calculada**. Se a conta deu `0,44 W`, instale `1 W` — o componente inteiro fica morno e dura a vida toda do equipamento.

## Por que um resistor só para LEDs em paralelo queima tudo

Esta é a ligação que eu mais vejo em plaquinhas de teste — três, quatro LEDs em paralelo com um resistor só no tronco, "para economizar". Funciona no primeiro minuto. Então um LED fica mais vivo que os outros. Depois apaga. Depois outro esquenta demais e abre. Dominó.

O mecanismo é fuga térmica, e ele é simples:

- **Nenhum par de LEDs tem o mesmo `Vf`.** Diferenças de lote e binning de fábrica colocam LEDs "iguais" com `200 mV` ou mais de diferença entre si.
- **O resistor comum limita a corrente total, não a de cada ramo.** O ramo de menor `Vf` fica com a maior fatia da corrente disponível.
- **LED que esquenta baixa o próprio `Vf`** (em torno de `−2 mV/°C` por junção, em corrente constante). Menos `Vf` → mais corrente naquele ramo → mais calor → menos `Vf` ainda. Realimentação positiva até o ramo abrir ou a trilha torrar.
- Quando o primeiro ramo abre, a corrente dele é redistribuída para os outros pelo mesmo resistor — que agora divide a sobrecarga entre menos LEDs. Cascata.

Resistor compartilhado em paralelo só é aceitável num caso: LEDs da **mesma fita, mesmo lote, casados na bancada** — e mesmo assim é gambiarra com data de validade. Em manutenção e em produto final, não se faz.

## Como ligar certo (três topologias que sobrevivem)

- **Série de LEDs iguais + um resistor:** a corrente é a mesma para todos, então não há disputa. Some os `Vf` (`3` brancos de `3,2 V` num `12 V`: sobram `2,4 V` para o resistor, `120 Ω` a `20 mA`) e confira a margem: a fonte precisa ficar **acima** da soma dos `Vf` máximos, senão sobra queda nenhuma para o resistor controlar.
- **Um resistor por ramo em paralelo:** cada ramo LED+resistor é dimensionado independente, como se fosse o único. É a topologia certa para indicadores e displays com vários LEDs independentes.
- **Nunca misture cores no mesmo ramo em série** sem recalcular: um branco (`3,2 V`) e um vermelho (`2,0 V`) na mesma série funcionam, mas os `Vf` somam diferente do que a intuição sugere — a conta usa o `Vf` real de cada um.

E se a soma dos `Vf` fica colada na fonte (ex.: `4` LEDs brancos em `12 V` = `12,8 V` de `Vf`)? Aí não há resistor que resolva: falta queda para limitar, e qualquer variação de lote muda a corrente brutalmente. Nesse caso, reduza a série ou use uma fonte de corrente (driver buck para LED), que é o limitador que não depende dessas contas.

Na dúvida entre o valor que a conta pede e o que tem na gaveta, eu jogo os valores na [Calculadora de Código de Cores](/calculadoras/resistor) para ler as faixas do que você tem em mãos — e a de LED para confirmar se esse valor entrega a corrente que o seu LED aguenta.
