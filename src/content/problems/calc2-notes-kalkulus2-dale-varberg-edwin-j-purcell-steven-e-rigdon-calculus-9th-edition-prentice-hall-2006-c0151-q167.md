---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q167
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q167.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$f(x) = x^3-3x+1; \qquad I = \left(-\tfrac{3}{2},3\right)$$

## Hint

Sketch the graph: the interval is open, so endpoint values are limits, not attained values.

## Solution

$$f'(x) = 3x^2-3 = 3(x-1)(x+1),$$

so the critical points are $x = -1$ and $x = 1$, with

$$f(-1) = 3, \qquad f(1) = -1.$$

Because the interval is open, the endpoints contribute only limiting values:

$$f\left(-\tfrac{3}{2}\right) = \tfrac{17}{8}, \qquad f(3) = 19.$$

As $x \to 3^{-}$ the values approach $19$, which is never attained, so there is no maximum. The value $-1$ is attained at $x = 1$ and is the minimum.

$$\boxed{\text{No maximum (the supremum is } 19\text{); \quad minimum } -1 \text{ at } x = 1}$$

Critical points: $x = -1$ and $x = 1$.
