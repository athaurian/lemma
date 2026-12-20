---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q434
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q434.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$h(t) = t^{2/3}; \quad [-2,2]$$

## Hint

Check differentiability at $t = 0$, which lies inside this interval.

## Solution

$h(t) = t^{2/3}$ is continuous on $[-2,2]$, but at $t = 0 \in (-2,2)$
$$h'(t) = \frac23 t^{-1/3} \to \pm\infty,$$
so $h$ is not differentiable at $0$ (vertical tangent). The Mean Value Theorem does not apply.

Sketch: a curve with a cusp-like vertical tangent at the origin, rising from $(0,0)$ to $(\pm2, 2^{2/3})$ on both sides.

$$\boxed{\text{MVT does not apply: } h \text{ is not differentiable at } t = 0}