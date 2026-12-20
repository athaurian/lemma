---
id: "calc2-npc-lp-01-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 25
question_label: "5"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int \sin^{-\frac{1}{3}}(9x)\cos^5(9x)\,dx$$

## Hint

Substitute $u = \sin(9x)$, rewrite $\cos^5$ as $(1 - u^2)^2\cos(9x)$, and expand.

## Solution

Let $u = \sin(9x)$, so $du = 9\cos(9x)\,dx$ and $\cos(9x)\,dx = \frac{1}{9}du$. Also

$$\cos^5(9x) = \left(\cos^2(9x)\right)^2\cos(9x) = (1 - u^2)^2\cos(9x).$$

Hence

$$\int u^{-1/3}(1 - u^2)^2\cdot\frac{1}{9}\,du = \frac{1}{9}\int\left(u^{-1/3} - 2u^{5/3} + u^{11/3}\right)du.$$

Integrating term by term,

$$\frac{1}{9}\left(\frac{3}{2}u^{2/3} - \frac{6}{8}u^{8/3} + \frac{3}{14}u^{14/3}\right) + C = \boxed{\frac{1}{6}u^{2/3} - \frac{1}{12}u^{8/3} + \frac{1}{42}u^{14/3} + C},$$

with $u = \sin(9x)$.
