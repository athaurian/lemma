---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q441
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q441.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(x) = x + \frac{1}{x}; \quad [1,2]$$

## Hint

On $[1,2]$ the function is continuous and differentiable. Solve $1 - \frac{1}{c^2} = \frac{f(2)-f(1)}{1}$.

## Solution

$f$ is continuous on $[1,2]$ and differentiable on $(1,2)$ (the singularity is at $0$, outside): MVT applies. Since $f(1) = 2$ and $f(2) = \tfrac52$,
$$\frac{f(2)-f(1)}{2-1} = \frac12.$$
Set $f'(c) = 1 - \frac{1}{c^2} = \frac12$: then $\frac{1}{c^2} = \frac12$, so $c^2 = 2$ and $c = \sqrt2 \approx 1.414 \in (1,2)$.

Sketch: on $[1,2]$ the curve is the increasing right branch $y = x + 1/x$ from $(1,2)$ to $(2,\tfrac52)$, concave up.

$$\boxed{\text{MVT applies; } c = \sqrt{2}}$$
