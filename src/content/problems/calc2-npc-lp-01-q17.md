---
id: "calc2-npc-lp-01-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$x = \ln(\sin(t)) \quad \text{dan} \quad y = \ln(\tan(t))$$

## Hint

Differentiate each equation with respect to $t$ and divide. Recall $\frac{d}{dt}\ln(\tan t) = \frac{\sec^2 t}{\tan t}$.

## Solution

Differentiate with respect to $t$:

$$\frac{dx}{dt} = \frac{\cos t}{\sin t} = \cot t,$$

$$\frac{dy}{dt} = \frac{\sec^2 t}{\tan t} = \frac{1}{\cos^2 t}\cdot\frac{\cos t}{\sin t} = \frac{1}{\sin t\cos t}.$$

Therefore

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{1}{\sin t\cos t}\cdot\frac{\sin t}{\cos t} = \boxed{\sec^2 t}.$$
