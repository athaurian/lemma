---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q433
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q433.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$h(t) = t^{2/3}; \quad [0,2]$$

## Hint

The awkward point $t = 0$ is an endpoint, so differentiability on the open interval $(0,2)$ is all that is required. Solve $\frac23 c^{-1/3} = \frac{h(2)-h(0)}{2}$.

## Solution

$h(t) = t^{2/3}$ is continuous on $[0,2]$ and differentiable on $(0,2)$ with $h'(t) = \tfrac23 t^{-1/3}$ (the endpoint $0$, where $h'$ blows up, is excluded from the open interval). So MVT applies. The secant slope is
$$\frac{h(2)-h(0)}{2-0} = \frac{2^{2/3}}{2} = 2^{-1/3}.$$
Set $\tfrac23 c^{-1/3} = 2^{-1/3}$: then $c^{-1/3} = \tfrac32\,2^{-1/3}$, so $c^{1/3} = \tfrac23\,2^{1/3}$ and
$$c = \left(\tfrac23\right)^3 \cdot 2 = \frac{16}{27} \approx 0.59 \in (0,2).$$

Sketch: on $[0,2]$ the curve rises from the origin with a vertical tangent at $0$, flattening as $t$ grows.

$$\boxed{\text{MVT applies; } c = \frac{16}{27}}$$
