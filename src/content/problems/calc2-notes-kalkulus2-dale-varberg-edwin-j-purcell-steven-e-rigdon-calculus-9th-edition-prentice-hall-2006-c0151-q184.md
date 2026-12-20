---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q184
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q184.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$h(t) = \frac{t^{5/3}}{2+t}; \qquad I = [-1,8]$$

## Hint

Use the quotient rule and factor $t^{2/3}$ out of the numerator.

## Solution

$$
h'(t) = \frac{\tfrac{5}{3}t^{2/3}(2+t)-t^{5/3}}{(2+t)^2}
= \frac{t^{2/3}\left[\tfrac{5}{3}(2+t)-t\right]}{(2+t)^2}
= \frac{\tfrac{2}{3}t^{2/3}(t+5)}{(2+t)^2}.
$$

On $(-1,8)$ the only zero is $t = 0$ (the point $t = -2$ is outside the interval and is not in the domain). Values:

$$h(-1) = \frac{(-1)^{5/3}}{1} = -1, \qquad h(0) = 0, \qquad h(8) = \frac{32}{10} = \frac{16}{5}.$$

$$\boxed{\text{Maximum } \tfrac{16}{5} \text{ at } t = 8; \quad \text{minimum } -1 \text{ at } t = -1}$$

Critical point: $t = 0$.
