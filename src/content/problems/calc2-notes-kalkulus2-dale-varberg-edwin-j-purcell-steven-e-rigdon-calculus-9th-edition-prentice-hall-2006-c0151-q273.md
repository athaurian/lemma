---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q273
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q273.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$f(x) = \frac{2x}{x^2 + 4} \text{ on } [0, \infty)$$

## Hint

$f'(x) = \frac{2(4 - x^2)}{(x^2 + 4)^2}$; also check the endpoint $x = 0$ and the limit as $x \to \infty$.

## Solution

$$f'(x) = \frac{2(x^2 + 4) - 2x\cdot 2x}{(x^2 + 4)^2} = \frac{2(4 - x^2)}{(x^2 + 4)^2}.$$

On $[0, \infty)$ the critical points are $x = 2$ (and $x = -2$ is outside). Sign: $f' > 0$ on $(0, 2)$, $f' < 0$ on $(2, \infty)$, so $x = 2$ is the global maximum candidate.

Values: $f(0) = 0$, $f(2) = \tfrac{4}{8} = \tfrac{1}{2}$, and $\lim_{x\to\infty} f(x) = 0$.

Hence the global maximum is

$$\boxed{\frac{1}{2} \text{ at } x = 2}$$

and the global minimum is

$$\boxed{0 \text{ at } x = 0}.$$
