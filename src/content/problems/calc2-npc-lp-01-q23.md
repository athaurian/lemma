---
id: "calc2-npc-lp-01-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 23
question_label: "3"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \sin(x)\cos(x)\sqrt{e + \cos^2(x)}\,dx$$

## Hint

Substitute $u = e + \cos^2(x)$; then $du = -2\sin(x)\cos(x)\,dx$.

## Solution

Let $u = e + \cos^2(x)$. Then $du = -2\sin(x)\cos(x)\,dx$, so $\sin(x)\cos(x)\,dx = -\frac{1}{2}du$, and

$$\int \sin(x)\cos(x)\sqrt{u}\,dx = -\frac{1}{2}\int u^{1/2}\,du = -\frac{1}{2}\cdot\frac{2}{3}u^{3/2} + C = \boxed{-\frac{1}{3}\left(e + \cos^2(x)\right)^{3/2} + C}.$$
