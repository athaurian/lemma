---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q236
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 42
question_label: '42'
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

Suppose that the cubic function $f(x)$ has three real zeros, $r_1$, $r_2$, and $r_3$. Show that its inflection point has $x$-coordinate

$$\frac{r_1 + r_2 + r_3}{3}.$$

*Hint:* $f(x) = a(x - r_1)(x - r_2)(x - r_3)$.

## Hint

Expand the factored cubic, read off the coefficient of $x^2$, and use the fact that the inflection point is where $f''(x) = 0$.

## Solution

Write

$$f(x) = a(x - r_1)(x - r_2)(x - r_3), \qquad a \neq 0.$$

Expanding the product,

$$f(x) = a\left[x^3 - (r_1 + r_2 + r_3)x^2 + (r_1r_2 + r_2r_3 + r_3r_1)x - r_1r_2r_3\right].$$

Differentiate twice:

$$f'(x) = a\left[3x^2 - 2(r_1 + r_2 + r_3)x + (r_1r_2 + r_2r_3 + r_3r_1)\right],$$

$$f''(x) = a\left[6x - 2(r_1 + r_2 + r_3)\right] = 6a\left(x - \frac{r_1 + r_2 + r_3}{3}\right).$$

Setting $f''(x) = 0$ gives

$$x = \frac{r_1 + r_2 + r_3}{3}.$$

Because $6a \neq 0$, $f''$ changes sign at this point, so it is indeed the $x$-coordinate of the (unique) inflection point of the cubic. $\blacksquare$
