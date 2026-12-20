---
id: "calc2-npc-lp-12-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{\pi}\int_{0}^{1} y\sin x\,dy\,dx$$

## Hint

The inner integral is in $y$ and $\sin x$ is a constant there.

## Solution

The inner integral is in $y$:

$$\int_{0}^{1} y\sin x\,dy = \sin x \cdot \left[\frac{y^{2}}{2}\right]_{0}^{1} = \frac{\sin x}{2}.$$

Then

$$\int_{0}^{\pi} \frac{\sin x}{2}\,dx = \frac{1}{2}\left[-\cos x\right]_{0}^{\pi} = \frac{1}{2}(1 + 1) = \boxed{1}.$$
