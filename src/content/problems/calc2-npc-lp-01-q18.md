---
id: "calc2-npc-lp-01-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$x = t^2 + 1 \quad \text{dan} \quad y = t^4 - 4$$

## Hint

Compute $\frac{dx}{dt}$ and $\frac{dy}{dt}$, then divide.

## Solution

Differentiate with respect to $t$:

$$\frac{dx}{dt} = 2t, \qquad \frac{dy}{dt} = 4t^3.$$

Therefore, for $t \neq 0$,

$$\boxed{\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{4t^3}{2t} = 2t^2}.$$
