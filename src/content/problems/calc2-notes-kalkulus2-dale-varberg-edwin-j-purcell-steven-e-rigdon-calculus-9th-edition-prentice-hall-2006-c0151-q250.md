---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q250
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 56
question_label: '56'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 171 / book p. 162)
has_diagram: false
---

## Problem

A 20-gallon barrel, as shown in Figure 23, leaks at the constant rate of $0.1$ gallon per day. Sketch a plot of the height $h$ of the water as a function of time $t$, assuming that the barrel is full at time $t = 0$. In your graph, pay special attention to the concavity of $h$.

## Hint

The barrel is widest at its middle. With $V$ decreasing at a constant rate, $\dfrac{dh}{dt} = \dfrac{-0.1}{A(h)}$ is largest where the cross-section is smallest.

## Solution

The barrel of Figure 23 is widest at its middle and narrower at the top and bottom.

The volume decreases at the constant rate $0.1$ gallon per day, and

$$\frac{dV}{dt} = A(h)\,\frac{dh}{dt} \;\Longrightarrow\; \frac{dh}{dt} = -\frac{0.1}{A(h)},$$

where $A(h)$ is the horizontal cross-sectional area at level $h$.

- From the top (full barrel) down to the middle, $A(h)$ increases, so $\left|\dfrac{dh}{dt}\right|$ decreases: $\dfrac{dh}{dt}$ is negative but rising toward $0$, so $h$ is **concave up**.
- From the middle down to the bottom, $A(h)$ decreases, so $\left|\dfrac{dh}{dt}\right|$ increases: $\dfrac{dh}{dt}$ becomes more negative, so $h$ is **concave down**.

Sketch: the curve starts at $(0, H)$ and falls, steep at first, flattening as it passes the widest part (an inflection point of $h(t)$ at mid-height), then steepening again as it approaches the bottom; it reaches $h = 0$ after $20/0.1 = 200$ days. The curve is always decreasing.
