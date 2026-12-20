---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q429
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q429.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(z) = \frac{1}{3}\left(z^3 + z - 4\right); \quad [-1,2]$$

## Hint

A polynomial always satisfies the hypotheses. Compute the secant slope, then solve $f'(z) = \frac{3z^2+1}{3}$ equal to it and keep only the roots in $(-1,2)$.

## Solution

$f$ is a polynomial, hence continuous on $[-1,2]$ and differentiable on $(-1,2)$: MVT applies. Since $f(2) = 2$ and $f(-1) = -2$,
$$\frac{f(2)-f(-1)}{2-(-1)} = \frac{4}{3}.$$
Set $f'(c) = \frac{3c^2+1}{3} = \frac43$, i.e. $3c^2 = 3$, so $c = \pm 1$. Only $c = 1$ lies in $(-1,2)$ (the point $c = -1$ is an endpoint, not interior).

Sketch: the cubic $y = \tfrac13(z^3+z-4)$, increasing, passing through $(1, -\tfrac23)$ and $(2,2)$.

$$\boxed{\text{MVT applies; } c = 1}$$
