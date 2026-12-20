---
id: "calc2-npc-lp-01-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 35
question_label: "15"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_0^1 \frac{x^3}{\sqrt{1 - x^2}}\,dx$$

## Hint

Substitute $u = 1 - x^2$; then $x^2 = 1 - u$ and $x\,dx = -\frac{1}{2}du$.

## Solution

Write $x^3\,dx = x^2\cdot x\,dx$ and let $u = 1 - x^2$. Then $du = -2x\,dx$ and $x^2 = 1 - u$; when $x = 0$, $u = 1$, and when $x = 1$, $u = 0$. So

$$\int_0^1 \frac{x^3}{\sqrt{1 - x^2}}\,dx = \int_1^0 \frac{1 - u}{\sqrt{u}}\left(-\frac{1}{2}du\right) = \frac{1}{2}\int_0^1\left(u^{-1/2} - u^{1/2}\right)du.$$

Then

$$\frac{1}{2}\left[2u^{1/2} - \frac{2}{3}u^{3/2}\right]_0^1 = \frac{1}{2}\left(2 - \frac{2}{3}\right) = \boxed{\frac{2}{3}}.$$
