---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q297
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q297.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Find two numbers whose product is $-16$ and the sum of whose squares is a minimum.

## Hint

Let one number be $x$. The other is $-16/x$, so minimize $x^{2} + 256/x^{2}$.

## Solution

Let the two numbers be $x$ and $y$ with $xy = -16$, so $y = -16/x$ and $x \ne 0$. The sum of their squares is

$$S(x) = x^{2} + y^{2} = x^{2} + \frac{256}{x^{2}}.$$

Differentiating,

$$S'(x) = 2x - \frac{512}{x^{3}}.$$

Setting $S'(x) = 0$ gives $x^{4} = 256$, so $x = \pm 4$. As $x \to 0$ or $|x| \to \infty$, $S(x) \to \infty$, so this critical point gives the minimum. For $x = 4$, $y = -4$ and

$$S = 4^{2} + (-4)^{2} = 32.$$

The two numbers are $4$ and $-4$ (in either order).
