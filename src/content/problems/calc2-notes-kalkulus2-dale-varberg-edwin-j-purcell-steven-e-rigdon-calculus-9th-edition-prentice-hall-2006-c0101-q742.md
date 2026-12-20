---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q742
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

42. Show that the hyperbolas $xy = 1$ and $x^2 - y^2 = 1$ intersect at right angles.

## Hint

At an intersection point, compute each slope implicitly and show their product is $-1$.

## Solution

The curves meet where $y = 1/x$ and $x^2 - 1/x^2 = 1$, that is where $x^4 - x^2 - 1 = 0$. Then $x^2 = \dfrac{1 + \sqrt{5}}{2} > 0$, so real intersection points exist.

At an intersection point $(a, b)$, with $ab = 1$ and $a^2 - b^2 = 1$:

- For $xy = 1$: $y = \dfrac{1}{x}$, so $y' = -\dfrac{1}{x^2} = -\dfrac{1}{a^2}$.
- For $x^2 - y^2 = 1$: $2x - 2yy' = 0$, so $y' = \dfrac{x}{y} = \dfrac{a}{b}$.

The product of the slopes is

$$\left(-\frac{1}{a^2}\right)\left(\frac{a}{b}\right) = -\frac{1}{ab} = -1.$$

Perpendicular tangent lines mean the curves intersect at right angles.
