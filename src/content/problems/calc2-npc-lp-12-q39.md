---
id: "calc2-npc-lp-12-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 39
question_label: "B19"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{2}\int_{0}^{\frac{\pi}{2}} r\cos\theta\,d\theta\,dr$$

## Hint

The inner integral is in $\theta$ and $r$ is a constant there.

## Solution

The inner integral is in $\theta$:

$$\int_{0}^{\frac{\pi}{2}} r\cos\theta\,d\theta = r\left[\sin\theta\right]_{0}^{\frac{\pi}{2}} = r(1 - 0) = r.$$

Then

$$\int_{0}^{2} r\,dr = \left[\frac{r^{2}}{2}\right]_{0}^{2} = \boxed{2}.$$
