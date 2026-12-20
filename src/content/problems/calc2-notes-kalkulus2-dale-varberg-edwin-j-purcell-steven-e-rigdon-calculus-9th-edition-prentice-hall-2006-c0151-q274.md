---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q274
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q274.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$g(x) = \frac{x^2}{x^3 + 32} \text{ on } [0, \infty)$$

## Hint

The numerator of $g'$ factors as $x(64 - x^3)$; also compare $g(0)$ with the limit at infinity.

## Solution

$$g'(x) = \frac{2x(x^3 + 32) - x^2\cdot 3x^2}{(x^3 + 32)^2} = \frac{64x - x^4}{(x^3 + 32)^2} = \frac{x(64 - x^3)}{(x^3 + 32)^2}.$$

On $[0, \infty)$ the critical points are $x = 0$ and $x = 4$. Sign: $g' > 0$ on $(0, 4)$ and $g' < 0$ on $(4, \infty)$.

Values: $g(0) = 0$, $g(4) = \tfrac{16}{96} = \tfrac{1}{6}$, and $\lim_{x\to\infty} g(x) = 0$.

Hence the global maximum is

$$\boxed{\frac{1}{6} \text{ at } x = 4}$$

and the global minimum is

$$\boxed{0 \text{ at } x = 0}.$$
