---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q371"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. pp. 49-50)"
rubric_files: []
has_diagram: false
---

## Problem

Using the same axes, draw the graph of $f(x) = |k(x - c)|^n$ for the following choices of parameters.

(a) $c = -1$, $k = 1.4$, $n = 0.7$
(b) $c = 2$, $k = 1.4$, $n = 1$
(c) $c = 0$, $k = 0.9$, $n = 0.6$

## Hint

Plot each curve with a graphing utility and compare. The parameter $c$ shifts the graph, $k$ scales it, and $n$ controls its shape near the minimum.

## Solution

Each graph is symmetric about the vertical line $x = c$ and has its minimum $(c, 0)$ there. Since $|k(x - c)|^n = k^n|x - c|^n$, the factor $k$ only scales the height by $k^n$.

(a) $f(x) = |1.4(x + 1)|^{0.7} \approx 1.266|x + 1|^{0.7}$: a sharply peaked curve with minimum at $(-1, 0)$, steep near the minimum and flatter for large $|x|$.

(b) $f(x) = |1.4(x - 2)| = 1.4|x - 2|$: the exact V-shape with corner $(2,0)$ and slopes $\pm 1.4$.

(c) $f(x) = |0.9x|^{0.6} \approx 0.939|x|^{0.6}$: peaked at the origin, very steep near $0$, and flatter than a line for large $|x|$, the flattest of the three since $n = 0.6 < 0.7 < 1$.
