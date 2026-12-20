---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q423
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q423.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(x) = |x|; \quad [1,2]$$

## Hint

On $[1,2]$ the function $|x|$ equals $x$, so check continuity and differentiability there, then solve $f'(c) = \frac{f(2)-f(1)}{2-1}$.

## Solution

On $[1,2]$, $f(x) = |x| = x$: it is continuous on $[1,2]$ and differentiable on $(1,2)$ with $f'(x) = 1$. So the Mean Value Theorem applies. The secant slope is
$$\frac{f(2) - f(1)}{2-1} = \frac{2-1}{1} = 1,$$
and $f'(c) = 1$ holds for every $c \in (1,2)$.

Sketch: the segment of the line $y = x$ from $(1,1)$ to $(2,2)$.

$$\boxed{\text{MVT applies; every } c \in (1,2) \text{ works}}$$
