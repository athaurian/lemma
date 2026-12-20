---
id: "calc2-npc-lp-01-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$x = 2\cos(5t) \quad \text{dan} \quad y = 3\sin(5t)$$

## Hint

Differentiate each equation with respect to $t$, then divide: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$.

## Solution

Differentiate with respect to $t$:

$$\frac{dx}{dt} = -10\sin(5t), \qquad \frac{dy}{dt} = 15\cos(5t).$$

Therefore

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{15\cos(5t)}{-10\sin(5t)} = \boxed{-\frac{3}{2}\cot(5t)}.$$
