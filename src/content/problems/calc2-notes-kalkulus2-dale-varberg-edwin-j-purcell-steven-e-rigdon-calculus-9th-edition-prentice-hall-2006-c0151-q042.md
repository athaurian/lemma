---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q042
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q042.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

In Problems 37-44, find the linear approximation to the given functions at the specified points. Plot the function and its linear approximation over the indicated interval.

$g(x) = x/(1 - x^2)$ at $a = \frac{1}{2}$, $[0, 1)$

## Hint

$g'(x) = \frac{1 + x^2}{(1 - x^2)^2}$. Use $L(x) = g(a) + g'(a)(x - a)$.

## Solution

At $a = \frac{1}{2}$,

$$g\left(\frac{1}{2}\right) = \frac{1/2}{3/4} = \frac{2}{3},$$

and by the quotient rule

$$g'(x) = \frac{(1 - x^2) + 2x^2}{(1 - x^2)^2} = \frac{1 + x^2}{(1 - x^2)^2}, \qquad g'\left(\frac{1}{2}\right) = \frac{5/4}{9/16} = \frac{20}{9}.$$

Therefore

$$L(x) = \frac{2}{3} + \frac{20}{9}\left(x - \frac{1}{2}\right) = \frac{20}{9}x - \frac{4}{9}.$$

The plot shows $g$ on $[0, 1)$, rising from $0$ and blowing up as $x \to 1^-$, with the tangent line at $(\frac{1}{2}, \frac{2}{3})$.
