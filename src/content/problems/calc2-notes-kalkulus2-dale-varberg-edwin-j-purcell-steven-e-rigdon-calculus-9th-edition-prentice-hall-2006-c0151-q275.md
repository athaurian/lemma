---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q275
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q275.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$h(x) = \frac{1}{x^2 + 4} \text{ on } [0, \infty)$$

## Hint

$h$ is largest where the denominator is smallest; as $x \to \infty$ it approaches $0$ without reaching it.

## Solution

$$h'(x) = -\frac{2x}{(x^2 + 4)^2}.$$

On $(0, \infty)$ the derivative is negative, so $h$ is decreasing; the only critical point is $x = 0$ (an endpoint).

Values: $h(0) = \tfrac{1}{4}$ and $\lim_{x \to \infty} h(x) = 0$.

Hence the global maximum is

$$\boxed{\frac{1}{4} \text{ at } x = 0}.$$

There is **no global minimum**: $h(x) > 0$ for every $x$, but $h(x)$ can be made as close to $0$ as we like by taking $x$ large. The greatest lower bound $0$ is not attained.
