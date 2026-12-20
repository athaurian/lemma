---
id: "calc2-npc-lp-01-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 30
question_label: "10"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \frac{e^x}{\sqrt{9 - e^x}}\,dx$$

## Hint

Substitute $u = 9 - e^x$.

## Solution

Let $u = 9 - e^x$, so $du = -e^x\,dx$. Then

$$\int \frac{e^x}{\sqrt{9 - e^x}}\,dx = -\int u^{-1/2}\,du = -2u^{1/2} + C = \boxed{-2\sqrt{9 - e^x} + C}.$$
