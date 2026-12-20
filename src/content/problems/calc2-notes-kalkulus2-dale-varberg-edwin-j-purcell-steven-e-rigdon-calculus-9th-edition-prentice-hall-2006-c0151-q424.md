---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q424
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q424.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$g(x) = |x|; \quad [-2,2]$$

## Hint

Check differentiability at the point where $|x|$ has a corner.

## Solution

$g(x) = |x|$ is continuous on $[-2,2]$, but at $x = 0 \in (-2,2)$ it is not differentiable: the left derivative is $-1$ and the right derivative is $+1$. The Mean Value Theorem requires differentiability on the open interval, so it does not apply.

Sketch: the V-shaped graph made of the segments $y = -x$ for $x \le 0$ and $y = x$ for $x \ge 0$, with a corner at the origin.

$$\boxed{\text{MVT does not apply: } g \text{ is not differentiable at } x = 0}$$
