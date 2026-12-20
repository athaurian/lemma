---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q248
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 171 / book p. 162)
has_diagram: false
---

## Problem

Water is being pumped into a cylindrical tank at a constant rate of 5 gallons per minute, as shown in Figure 21. The tank has diameter 3 feet and length 9.5 feet. The volume of the tank is $\pi r^2 l = \pi \times 1.5^2 \times 9.5 \approx 67.152$ cubic feet $\approx 500$ gallons. Without doing any calculations, sketch a graph of the height $h$ of the water as a function of time $t$ (see Example 6). Where is $h$ concave up? Concave down?

## Hint

A cylinder has the same horizontal cross-section at every height, so the volume grows linearly with the height.

## Solution

The tank is a cylinder lying on its side, so the horizontal cross-section at every water level is a rectangle of the same width and length: the area $A$ of the water surface does not depend on the height.

Since water enters at a constant volume rate, $\dfrac{dV}{dt} = 5$ gallons per minute, and $\dfrac{dV}{dt} = A\,\dfrac{dh}{dt}$ with $A$ constant, we get

$$\frac{dh}{dt} = \frac{5}{A} = \text{constant}.$$

So $h(t)$ is a straight line: $h(t) = \dfrac{5}{A}\,t$.

Sketch: a straight line starting at the origin and rising linearly until the tank is full (after about $500/5 = 100$ minutes). Because $h'' = 0$, the graph is **neither concave up nor concave down** (concave up nowhere, concave down nowhere).
