---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q299
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q299.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

For what number does the principal fourth root exceed twice the number by the largest amount?

## Hint

Maximize $f(x) = x^{1/4} - 2x$ on $x \ge 0$.

## Solution

Let $x \ge 0$ and $f(x) = x^{1/4} - 2x$. Then

$$f'(x) = \frac{1}{4}x^{-3/4} - 2.$$

Setting $f'(x) = 0$ gives $x^{-3/4} = 8$, hence $x^{3/4} = \frac{1}{8}$ and

$$x = \left(\frac{1}{8}\right)^{4/3} = \frac{1}{16}.$$

Since $f''(x) = -\frac{3}{16}x^{-7/4} < 0$, this is a maximum. The largest excess is

$$f\left(\frac{1}{16}\right) = \left(\frac{1}{16}\right)^{1/4} - \frac{2}{16} = \frac{1}{2} - \frac{1}{8} = \frac{3}{8}.$$

So the number is $\boxed{\frac{1}{16}}$, with largest excess $\frac{3}{8}$.
