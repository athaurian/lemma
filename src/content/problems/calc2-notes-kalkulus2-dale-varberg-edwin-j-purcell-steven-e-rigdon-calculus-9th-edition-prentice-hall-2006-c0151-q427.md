---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q427
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q427.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$H(s) = s^2 + 3s - 1; \quad [-3,1]$$

## Hint

Polynomial: MVT applies. Solve $H'(c) = \frac{H(1)-H(-3)}{1-(-3)}$.

## Solution

$H$ is a polynomial, hence continuous on $[-3,1]$ and differentiable on $(-3,1)$: MVT applies. Since $H(1) = 3$ and $H(-3) = 9 - 9 - 1 = -1$,
$$\frac{H(1)-H(-3)}{1-(-3)} = \frac{3-(-1)}{4} = 1.$$
Set $H'(c) = 2c + 3 = 1$, so $c = -1 \in (-3,1)$.

Sketch: the parabola $y = s^2+3s-1$ with vertex $\left(-\tfrac32, -\tfrac{13}{4}\right)$ over $[-3,1]$.

$$\boxed{\text{MVT applies; } c = -1}$$
