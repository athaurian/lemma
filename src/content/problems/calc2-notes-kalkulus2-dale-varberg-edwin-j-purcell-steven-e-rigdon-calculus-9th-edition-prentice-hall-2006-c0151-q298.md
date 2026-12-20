---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q298
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q298.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

For what number does the principal square root exceed eight times the number by the largest amount?

## Hint

Maximize the excess $f(x) = \sqrt{x} - 8x$ on $x \ge 0$.

## Solution

Let $x \ge 0$ and $f(x) = \sqrt{x} - 8x$. Then

$$f'(x) = \frac{1}{2\sqrt{x}} - 8.$$

Setting $f'(x) = 0$ gives $\sqrt{x} = \frac{1}{16}$, so $x = \frac{1}{256}$. Since $f''(x) = -\frac{1}{4}x^{-3/2} < 0$, this is a maximum. The largest excess is

$$f\left(\frac{1}{256}\right) = \frac{1}{16} - \frac{8}{256} = \frac{1}{16} - \frac{1}{32} = \frac{1}{32}.$$

So the number is $\boxed{\frac{1}{256}}$, with largest excess $\frac{1}{32}$.
