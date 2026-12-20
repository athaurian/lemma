---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q249
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 55
question_label: '55'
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

A liquid is poured into the container shown in Figure 22 at the rate of 3 cubic inches per second. The container holds about 24 cubic inches. Sketch a graph of the height $h$ of the liquid as a function of time $t$. In your graph, pay special attention to the concavity of $h$.

## Hint

$\dfrac{dh}{dt} = \dfrac{3}{A(h)}$, where $A(h)$ is the cross-sectional area at height $h$: the level rises fast where the container is narrow and slowly where it is wide.

## Solution

The container of Figure 22 is a vase: narrow at the base, bulging outward to its widest part in the lower middle, then narrowing again into a neck near the top.

Since the liquid enters at the constant volume rate $3$ in$^3$/s,

$$\frac{dh}{dt} = \frac{3}{A(h)},$$

where $A(h)$ is the horizontal cross-sectional area at height $h$.

- In the lower part, the vase widens as $h$ grows, so $A(h)$ increases and $\dfrac{dh}{dt}$ decreases: $h$ is increasing and **concave down**.
- Above the widest point, the vase narrows toward the neck, so $A(h)$ decreases and $\dfrac{dh}{dt}$ increases: $h$ is increasing and **concave up**.

The transition occurs at the level of the widest cross-section, where $A$ is maximal and $h'' $ changes sign (an inflection point of $h(t)$).

Sketch: starting at the origin with a fairly steep slope, the curve bends downward as the vase widens, is least steep at the widest level, then bends upward as the neck narrows, becoming steep again near the top. The whole curve is increasing, and the filling time is about $24/3 = 8$ seconds.
