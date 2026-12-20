---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q431
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q431.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$h(x) = \frac{x}{x-3}; \quad [0,2]$$

## Hint

The pole $x = 3$ is outside the interval, so MVT applies. Solve $h'(c) = -\frac{3}{(c-3)^2} = \frac{h(2)-h(0)}{2}$.

## Solution

$h$ is continuous on $[0,2]$ (the only discontinuity is at $x = 3$) and differentiable on $(0,2)$: MVT applies. Since $h(2) = -2$ and $h(0) = 0$,
$$\frac{h(2)-h(0)}{2-0} = -1.$$
Set $h'(c) = -\frac{3}{(c-3)^2} = -1$, so $(c-3)^2 = 3$ and $c = 3 \pm \sqrt{3}$. Only $c = 3 - \sqrt{3} \approx 1.27$ lies in $(0,2)$.

Sketch: on $[0,2]$ the curve falls from $(0,0)$ to $(2,-2)$, bending like a piece of the hyperbola with asymptote $x = 3$.

$$\boxed{\text{MVT applies; } c = 3 - \sqrt{3}}$$
