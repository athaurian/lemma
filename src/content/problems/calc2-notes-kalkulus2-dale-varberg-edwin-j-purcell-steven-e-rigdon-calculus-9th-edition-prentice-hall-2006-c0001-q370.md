---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q370"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Your computer algebra system (CAS) may allow the use of parameters in defining functions. In each case, draw the graph of $y = f(x)$ for the specified values of the parameter $k$, using the same axes and $-5 \le x \le 5$.

(a) $f(x) = |kx|^{0.7}$ for $k = 1, 2, 0.5$, and $0.2$.
(b) $f(x) = |x - k|^{0.7}$ for $k = 0, 2, -0.5$, and $-3$.
(c) $f(x) = |x|^k$ for $k = 0.4, 0.7, 1$, and $1.7$.

## Hint

Use a graphing utility to plot each family. Watch how $k$ changes the graph: as a factor inside, as a shift inside, or as an exponent.

## Solution

(a) All curves are symmetric, pass through the origin, and are even. Since $|kx|^{0.7} = k^{0.7}|x|^{0.7}$, increasing $k$ stretches the graph vertically: $k = 2$ gives the steepest curve and $k = 0.2$ the flattest. For $k = 1$ the curve is $|x|^{0.7}$, which is very steep near $0$ and flatter than a line for large $|x|$.

(b) Here $k$ shifts the graph horizontally: the minimum sits at $(k, 0)$. So the curves have corners at $(0,0)$, $(2,0)$, $(-0.5,0)$, and $(-3,0)$, all with the same shape $|x|^{0.7}$.

(c) All pass through $(0,0)$ and $(\pm 1, 1)$. For $k = 1$ the graph is the V-shape $|x|$. For $k = 0.4$ and $0.7$ it is sharply peaked at the origin and flatter than a line farther out. For $k = 1.7$ it is rounded and flat near the origin, like a parabola, and grows faster for large $|x|$.
