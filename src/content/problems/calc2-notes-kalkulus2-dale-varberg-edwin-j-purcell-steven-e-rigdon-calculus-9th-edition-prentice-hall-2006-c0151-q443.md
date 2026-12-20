---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q443
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q443.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(x) = x + |x|; \quad [-2,1]$$

## Hint

Write $x + |x|$ as a piecewise function and check differentiability at the break point $x = 0$.

## Solution

$$f(x) = \begin{cases} 0, & x \le 0 \\ 2x, & x > 0 \end{cases}$$
The function is continuous everywhere, but at $x = 0 \in (-2,1)$ the left derivative is $0$ while the right derivative is $2$: $f$ is not differentiable at $0$. The Mean Value Theorem does not apply.

Sketch: a flat segment along the $x$-axis for $x \le 0$ and the line $y = 2x$ for $x > 0$, meeting at the origin with a kink.

$$\boxed{\text{MVT does not apply: } f \text{ is not differentiable at } x = 0}$$
