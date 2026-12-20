---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q141
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q141.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Solve the given inequality (see Section 0.2):

$$\frac{x(x-2)}{x^2-4} \ge 0$$

## Hint

Factor $x^2-4$ and cancel the common factor, but remember the original expression is undefined at $x = \pm 2$.

## Solution

Factor the denominator and simplify:

$$\frac{x(x-2)}{x^2-4} = \frac{x(x-2)}{(x-2)(x+2)} = \frac{x}{x+2}, \qquad x \ne \pm 2.$$

Now solve $\dfrac{x}{x+2} \ge 0$. The numerator vanishes at $x = 0$ and the denominator at $x = -2$:

- For $x < -2$: numerator and denominator are both negative, so the quotient is positive.
- For $-2 < x < 0$: the quotient is negative.
- For $x \ge 0$: the quotient is nonnegative.

Keep the excluded points $x = -2$ and $x = 2$ out of the set:

$$\boxed{(-\infty,-2)\cup[0,2)\cup(2,\infty)}$$
