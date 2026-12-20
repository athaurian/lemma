---
id: "calc2-npc-lp-01-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 22
question_label: "2"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int x\sqrt{x^2 + 4}\,dx$$

## Hint

Substitute $u = x^2 + 4$; the factor $x\,dx$ is exactly $\frac{1}{2}du$.

## Solution

Let $u = x^2 + 4$, so $du = 2x\,dx$ and $x\,dx = \frac{1}{2}du$. Then

$$\int x\sqrt{x^2 + 4}\,dx = \frac{1}{2}\int u^{1/2}\,du = \frac{1}{2}\cdot\frac{2}{3}u^{3/2} + C = \boxed{\frac{1}{3}\left(x^2 + 4\right)^{3/2} + C}.$$
