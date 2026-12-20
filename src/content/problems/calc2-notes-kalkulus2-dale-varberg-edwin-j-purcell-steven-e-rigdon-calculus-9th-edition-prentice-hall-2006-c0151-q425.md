---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q425
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q425.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(x) = x^2 + x; \quad [-2,2]$$

## Hint

A polynomial is continuous and differentiable everywhere, so MVT applies; solve $2c + 1 = \frac{f(2)-f(-2)}{4}$.

## Solution

$f$ is a polynomial, hence continuous on $[-2,2]$ and differentiable on $(-2,2)$: the Mean Value Theorem applies. Since $f(2) = 6$ and $f(-2) = 2$, the secant slope is
$$\frac{f(2)-f(-2)}{2-(-2)} = \frac{6-2}{4} = 1.$$
Set $f'(c) = 2c + 1 = 1$, so $c = 0 \in (-2,2)$.

Sketch: the parabola $y = x^2+x$ with vertex at $\left(-\tfrac12, -\tfrac14\right)$ over $[-2,2]$, passing through $(-2,2)$, $(0,0)$ and $(2,6)$.

$$\boxed{\text{MVT applies; } c = 0}$$
