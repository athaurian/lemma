---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q219
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q219.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

19. Find the current $I$ as a function of time for the circuit of Figure 3 if the switch $S$ is closed and $I = 0$ at $t = 0$.

Figure description: Figure 3 shows a series circuit with a switch $S$, a DC source $E = 1$ V, a resistor $R = 10^{6}$ $\Omega$, and an inductor $L = 1$ H.

## Hint

For a series RL circuit, $L\frac{dI}{dt} + RI = E$. Divide by $L$ and use the integrating factor $e^{Rt/L}$.

## Solution

The circuit is a series RL circuit, so the current satisfies

$$L\frac{dI}{dt} + RI = E.$$

With $L = 1$ H, $R = 10^{6}$ $\Omega$ and $E = 1$ V,

$$\frac{dI}{dt} + 10^{6}I = 1, \qquad I(0) = 0.$$

Multiplying by $e^{10^{6}t}$,

$$\frac{d}{dt}\left(Ie^{10^{6}t}\right) = e^{10^{6}t},$$

so

$$Ie^{10^{6}t} = 10^{-6}e^{10^{6}t} + C$$

and

$$I = 10^{-6} + Ce^{-10^{6}t}.$$

The initial condition gives $C = -10^{-6}$, so

$$I(t) = 10^{-6}\left(1 - e^{-10^{6}t}\right).$$

Check: $I(0) = 0$ and $I' + 10^{6}I = e^{-10^{6}t} + 1 - e^{-10^{6}t} = 1$.
