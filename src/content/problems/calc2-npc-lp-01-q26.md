---
id: "calc2-npc-lp-01-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 26
question_label: "6"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \frac{e^{2x}}{e^{4x} + 1}\,dx$$

## Hint

Substitute $u = e^{2x}$ and note that $e^{4x} = u^2$.

## Solution

Let $u = e^{2x}$, so $du = 2e^{2x}\,dx$ and $e^{4x} = u^2$. Then

$$\int \frac{e^{2x}}{e^{4x} + 1}\,dx = \frac{1}{2}\int\frac{du}{u^2 + 1} = \frac{1}{2}\arctan(u) + C = \boxed{\frac{1}{2}\arctan\left(e^{2x}\right) + C}.$$
