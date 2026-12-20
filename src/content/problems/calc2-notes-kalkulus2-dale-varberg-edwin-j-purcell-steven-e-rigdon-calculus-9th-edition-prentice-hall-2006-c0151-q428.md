---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q428
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q428.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$F(x) = \frac{x^3}{3}; \quad [-2,2]$$

## Hint

Polynomial: MVT applies. Solve $F'(c) = c^2 = \frac{F(2)-F(-2)}{2-(-2)}$; expect two solutions.

## Solution

$F$ is a polynomial, hence continuous on $[-2,2]$ and differentiable on $(-2,2)$: MVT applies. Since $F(2) = \tfrac83$ and $F(-2) = -\tfrac83$,
$$\frac{F(2)-F(-2)}{2-(-2)} = \frac{\tfrac{16}{3}}{4} = \frac43.$$
Set $F'(c) = c^2 = \tfrac43$, so $c = \pm\tfrac{2}{\sqrt{3}} = \pm\tfrac{2\sqrt{3}}{3}$, and both lie in $(-2,2)$.

Sketch: the cubic $y = x^3/3$ over $[-2,2]$, increasing through the origin.

$$\boxed{\text{MVT applies; } c = \pm\frac{2\sqrt{3}}{3}}$$
