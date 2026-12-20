---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q39"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 39
question_label: "3.7 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 206)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object thrown from the edge of a 42-foot cliff follows the path given by
$$y = -\frac{2x^2}{25} + x + 42$$
(Figure 10). An observer stands 3 feet from the bottom of the cliff.

(a) Find the position of the object when it is closest to the observer.

(b) Find the position of the object when it is farthest from the observer.

## Hint

Place the cliff base at the origin so the observer is at $(3,0)$, then optimize the squared distance $D^2(x) = (x-3)^2 + y(x)^2$ on the flight interval.

## Solution

Put the base of the cliff at the origin, so the observer is at $(3,0)$ and the object is at $(x,y)$ with $y = -\frac{2x^2}{25} + x + 42$. It lands where $y = 0$:
$$-\frac{2x^2}{25} + x + 42 = 0 \;\Longrightarrow\; 2x^2 - 25x - 1050 = 0 \;\Longrightarrow\; x = 30,$$
so $0 \le x \le 30$. The squared distance is
$$D^2(x) = (x-3)^2 + \left(-\frac{2x^2}{25} + x + 42\right)^2.$$
Setting the derivative to zero,
$$2(x-3) + 2\left(-\frac{2x^2}{25} + x + 42\right)\left(1 - \frac{4x}{25}\right) = 0,$$
and solving numerically gives the critical points $x \approx 6.77280$ and $x \approx 28.02794$. Comparing values:
$$
\begin{array}{c|c|c}
x & y & D \\ \hline
0 & 42 & 42.107 \\
6.77280 & 45.10313 & 45.261 \\
28.02794 & 7.18271 & 26.038 \\
30 & 0 & 27.000
\end{array}
$$
**(a)** Closest: $\boxed{(x, y) \approx (28.02794,\ 7.18271)}$, at distance $\approx 26.04$ ft.

**(b)** Farthest: $\boxed{(x, y) \approx (6.77280,\ 45.10313)}$, at distance $\approx 45.26$ ft.
