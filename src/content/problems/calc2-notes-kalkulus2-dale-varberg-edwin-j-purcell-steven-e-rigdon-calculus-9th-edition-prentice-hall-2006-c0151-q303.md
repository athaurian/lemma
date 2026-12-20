---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q303
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q303.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

What number exceeds its square by the maximum amount? Begin by convincing yourself that this number is on the interval $[0,1]$.

## Hint

Maximize $f(x) = x - x^{2}$.

## Solution

Let $f(x) = x - x^{2}$. If $x < 0$ then $f(x) < 0 = f(0)$, and if $x > 1$ then $f(x) < 0 = f(1)$. Hence the maximum occurs on $[0,1]$.

$$f'(x) = 1 - 2x = 0 \implies x = \frac{1}{2}.$$

Since $f''(x) = -2 < 0$, this is a maximum, and

$$f\left(\frac{1}{2}\right) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}.$$

The number is $\boxed{\frac{1}{2}}$, and it exceeds its square by $\frac{1}{4}$.
