---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q748
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q748.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 144 / book p. 135)"
has_diagram: false
---

## Problem

48. Find all points on the curve $x^2y - xy^2 = 2$ where the tangent line is vertical, that is, where $dx/dy = 0$.

## Hint

Differentiate implicitly with $x$ as a function of $y$, set $dx/dy = 0$, and check each candidate against the curve.

## Solution

Differentiate $x^2y - xy^2 = 2$ with respect to $y$, treating $x$ as a function of $y$:

$$\left(2xy - y^2\right)\frac{dx}{dy} + x^2 - 2xy = 0,$$

$$\frac{dx}{dy} = \frac{2xy - x^2}{2xy - y^2} = \frac{x(2y - x)}{y(2x - y)}.$$

Setting $dx/dy = 0$ requires $x(2y - x) = 0$ with a nonzero denominator.

- If $x = 0$, the curve gives $0 = 2$, impossible.
- If $x = 2y$, the curve gives $4y^3 - 2y^3 = 2y^3 = 2$, so $y = 1$ and $x = 2$.

At $(2, 1)$ the denominator is $y(2x - y) = 3 \neq 0$, so $dx/dy = 0$ there. The only such point is

$$(2, 1).$$
