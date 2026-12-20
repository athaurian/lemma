---
id: "calc2-npc-lp-01-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 24
question_label: "4"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \frac{x^2}{\sqrt[3]{x^3 + 9}}\,dx$$

## Hint

Substitute $u = x^3 + 9$, since $du = 3x^2\,dx$.

## Solution

Let $u = x^3 + 9$, so $du = 3x^2\,dx$ and $x^2\,dx = \frac{1}{3}du$. Then

$$\int \frac{x^2}{\sqrt[3]{x^3 + 9}}\,dx = \frac{1}{3}\int u^{-1/3}\,du = \frac{1}{3}\cdot\frac{3}{2}u^{2/3} + C = \boxed{\frac{1}{2}\left(x^3 + 9\right)^{2/3} + C}.$$
