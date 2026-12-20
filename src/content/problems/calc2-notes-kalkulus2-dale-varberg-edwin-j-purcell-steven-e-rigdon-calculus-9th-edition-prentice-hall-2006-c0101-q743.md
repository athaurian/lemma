---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q743
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 43
question_label: '43'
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

43. Show that the graphs of $2x^2 + y^2 = 6$ and $y^2 = 4x$ intersect at right angles.

## Hint

Find the intersection points first, then compute the tangent slope of each curve at those points and multiply.

## Solution

At an intersection point both equations hold. Substituting $y^2 = 4x$ into $2x^2 + y^2 = 6$:

$$2x^2 + 4x = 6 \iff x^2 + 2x - 3 = 0 \iff (x + 3)(x - 1) = 0.$$

Since $y^2 = 4x \ge 0$, the root $x = -3$ is impossible. So $x = 1$ and $y = \pm 2$, giving the points $(1, 2)$ and $(1, -2)$.

The tangent slopes are:

- For $2x^2 + y^2 = 6$: $4x + 2yy' = 0 \iff y' = -\dfrac{2x}{y}$.
- For $y^2 = 4x$: $2yy' = 4 \iff y' = \dfrac{2}{y}$.

At $(1, 2)$ the slopes are $-1$ and $1$, with product $-1$. At $(1, -2)$ the slopes are $1$ and $-1$, again with product $-1$. The tangent lines are perpendicular at both points, so the graphs intersect at right angles.
