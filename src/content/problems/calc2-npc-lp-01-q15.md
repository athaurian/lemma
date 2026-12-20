---
id: "calc2-npc-lp-01-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$x = t^{2t} \quad \text{dan} \quad y = \cos(t^3)$$

## Hint

Write $t^{2t} = e^{2t\ln t}$ before differentiating $x$ with respect to $t$.

## Solution

For $x = t^{2t} = e^{2t\ln t}$, the chain and product rules give

$$\frac{dx}{dt} = e^{2t\ln t}\left(2\ln t + 2t\cdot\frac{1}{t}\right) = 2t^{2t}(\ln t + 1).$$

For $y = \cos(t^3)$,

$$\frac{dy}{dt} = -3t^2\sin(t^3).$$

Therefore

$$\boxed{\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = -\frac{3t^2\sin(t^3)}{2t^{2t}(\ln t + 1)}}.$$
