---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q747
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q747.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 144 / book p. 135)"
has_diagram: false
---

## Problem

47. The curve $x^2 - xy + y^2 = 16$ is an ellipse centered at the origin and with the line $y = x$ as its major axis. Find the equations of the tangent lines at the two points where the ellipse intersects the $x$-axis.

## Hint

Set $y = 0$ to find the intersection points, then compute the tangent slope implicitly at each one.

## Solution

On the $x$-axis $y = 0$, so $x^2 = 16$ and the points are $(4, 0)$ and $(-4, 0)$.

Differentiate implicitly:

$$2x - y - xy' + 2yy' = 0 \iff y'(2y - x) = y - 2x \iff y' = \frac{y - 2x}{2y - x}.$$

At $(4, 0)$: $y' = \dfrac{-8}{-4} = 2$, so the tangent is $y = 2(x - 4)$, that is, $y = 2x - 8$.

At $(-4, 0)$: $y' = \dfrac{8}{4} = 2$, so the tangent is $y = 2(x + 4)$, that is, $y = 2x + 8$.
