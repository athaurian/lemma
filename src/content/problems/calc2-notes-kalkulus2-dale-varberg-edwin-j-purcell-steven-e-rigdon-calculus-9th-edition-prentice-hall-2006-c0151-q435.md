---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q435
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q435.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$g(x) = x^{5/3}; \quad [0,1]$$

## Hint

$g'(x) = \tfrac53 x^{2/3}$ exists on $(0,1)$ (the endpoint $0$ is excluded), so MVT applies. Solve $\tfrac53 c^{2/3} = 1$.

## Solution

$g$ is continuous on $[0,1]$ and differentiable on $(0,1)$ with $g'(x) = \tfrac53 x^{2/3}$: MVT applies. The secant slope is
$$\frac{g(1)-g(0)}{1-0} = 1.$$
Set $\tfrac53 c^{2/3} = 1$: then $c^{2/3} = \tfrac35$, so
$$c = \left(\tfrac35\right)^{3/2} = \frac{3\sqrt{15}}{25} \approx 0.465 \in (0,1).$$

Sketch: on $[0,1]$ the curve rises from the origin with a horizontal tangent at $0$ (since $g'(0)=0$), steepening as $x$ grows.

$$\boxed{\text{MVT applies; } c = \left(\tfrac35\right)^{3/2} = \frac{3\sqrt{15}}{25}}$$
