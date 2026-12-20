---
id: "calc2-npc-lp-01-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 34
question_label: "14"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_0^{\pi/4} \tan^3(x)\sec^2(x)\,dx$$

## Hint

Substitute $u = \tan x$, since $du = \sec^2 x\,dx$.

## Solution

Let $u = \tan x$, so $du = \sec^2 x\,dx$. When $x = 0$, $u = 0$; when $x = \frac{\pi}{4}$, $u = 1$. Then

$$\int_0^{\pi/4}\tan^3(x)\sec^2(x)\,dx = \int_0^1 u^3\,du = \left[\frac{u^4}{4}\right]_0^1 = \boxed{\frac{1}{4}}.$$
