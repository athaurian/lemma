---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q426
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q426.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$g(x) = (x+1)^2; \quad [-1,1]$$

## Hint

Polynomial: MVT applies. Solve $g'(c) = \frac{g(1)-g(-1)}{1-(-1)}$.

## Solution

$g$ is a polynomial, so it is continuous on $[-1,1]$ and differentiable on $(-1,1)$: MVT applies. With $g(1) = 4$ and $g(-1) = 0$,
$$\frac{g(1)-g(-1)}{1-(-1)} = \frac{4-0}{2} = 2.$$
Set $g'(c) = 2(c+1) = 2$, so $c = 0 \in (-1,1)$.

Sketch: the parabola $y = (x+1)^2$ with vertex $(-1,0)$, rising to $(1,4)$ over $[-1,1]$.

$$\boxed{\text{MVT applies; } c = 0}$$
