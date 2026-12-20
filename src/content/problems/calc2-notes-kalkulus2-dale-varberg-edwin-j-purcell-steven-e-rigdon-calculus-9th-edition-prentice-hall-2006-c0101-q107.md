---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q107
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q107.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 106 / book p. 97)"
has_diagram: false
---

## Problem

Consider $y = x^2 + 1$.

(a) Sketch its graph as carefully as you can.
(b) Draw the tangent line at $(1, 2)$.
(c) Estimate the slope of this tangent line.
(d) Calculate the slope of the secant line through $(1, 2)$ and $(1.01, (1.01)^2 + 1.0)$.
(e) Find by the limit process (see Example 1) the slope of the tangent line at $(1, 2)$.

## Hint

For (d) apply the slope formula to the two points. For (e) expand $f(1 + h) = (1 + h)^2 + 1$, simplify the difference quotient, and let $h \to 0$.

## Solution

(a) The graph is the parabola $y = x^2 + 1$ with vertex $(0, 1)$, passing through $(\pm 1, 2)$ and $(\pm 2, 5)$.

(b) The tangent at $(1, 2)$ touches the parabola at that point and is steeper than the curve just to its right.

(c) Reading the tangent from the sketch, it rises about 2 units for each unit to the right, so the slope is approximately $2$.

(d) The secant slope through $(1, 2)$ and $(1.01, (1.01)^2 + 1.0)$ is
$$\frac{((1.01)^2 + 1) - 2}{1.01 - 1} = \frac{0.0201}{0.01} = 2.01.$$

(e) With $f(x) = x^2 + 1$,
$$\lim_{h \to 0} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0} \frac{(2h + h^2)}{h} = \lim_{h \to 0} (2 + h) = 2.$$
