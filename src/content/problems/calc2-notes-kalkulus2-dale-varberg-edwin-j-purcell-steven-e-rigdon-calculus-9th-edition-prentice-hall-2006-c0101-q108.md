---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q108
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q108.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 106-107 / book p. 97-98)"
has_diagram: false
---

## Problem

Consider $y = x^3 - 1$.

(a) Sketch its graph as carefully as you can.
(b) Draw the tangent line at $(2, 7)$.
(c) Estimate the slope of this tangent line.
(d) Calculate the slope of the secant line through $(2, 7)$ and $(2.01, (2.01)^3 - 1.0)$.
(e) Find by the limit process (see Example 1) the slope of the tangent line at $(2, 7)$.

## Hint

For (d) use the slope formula between the two given points. For (e) expand $(2 + h)^3$ and cancel the common factor $h$ before taking the limit.

## Solution

(a) The graph is the cubic $y = x^3 - 1$. It rises everywhere, passes through $(0, -1)$, $(1, 0)$ and $(2, 7)$, and has a momentary flat tangent at the origin.

(b) The tangent at $(2, 7)$ touches the curve there and is very steep.

(c) From the sketch the tangent rises about 12 units per unit to the right, so the slope is approximately $12$.

(d) The secant slope through $(2, 7)$ and $(2.01, (2.01)^3 - 1.0)$ is
$$\frac{((2.01)^3 - 1) - 7}{2.01 - 2} = \frac{8.120601 - 8}{0.01} = 12.0601.$$

(e) With $f(x) = x^3 - 1$,
$$\lim_{h \to 0} \frac{f(2 + h) - f(2)}{h} = \lim_{h \to 0} \frac{(8 + 12h + 6h^2 + h^3) - 8}{h} = \lim_{h \to 0} (12 + 6h + h^2) = 12.$$
