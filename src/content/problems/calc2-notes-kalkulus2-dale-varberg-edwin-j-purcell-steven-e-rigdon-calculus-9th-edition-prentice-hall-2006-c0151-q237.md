---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q237
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Suppose that $f'(x) > 0$ and $g'(x) > 0$ for all $x$. What simple additional conditions (if any) are needed to guarantee that:

(a) $f(x) + g(x)$ is increasing for all $x$;

(b) $f(x) \cdot g(x)$ is increasing for all $x$;

(c) $f(g(x))$ is increasing for all $x$?

## Hint

Differentiate each combination: sums add their derivatives, products follow the product rule, and compositions follow the chain rule.

## Solution

We are given $f' > 0$ and $g' > 0$ everywhere.

**(a)** $(f + g)' = f' + g' > 0$. No additional condition is needed: the sum is always increasing.

**(b)** $(fg)' = f'g + fg'$. Since $f' > 0$ and $g' > 0$, this product rule gives $(fg)' > 0$ whenever $f > 0$ and $g > 0$. So the additional condition is that $f$ and $g$ are both positive (both negative would make $fg$ decreasing). If, say, $f > 0$ and $g < 0$, then $(fg)' < 0$ and the product is decreasing.

**(c)** $(f \circ g)'(x) = f'(g(x))\,g'(x)$. Since $f' > 0$ everywhere and $g'(x) > 0$, the product is positive for every $x$. No additional condition is needed: the composition is always increasing.
