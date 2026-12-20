---
id: "calc2-npc-lp-01-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 32
question_label: "12"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_0^\pi e^{-\cos(x)}\sin(x)\,dx$$

## Hint

Substitute $u = \cos x$; mind the sign of $du$ and the new bounds.

## Solution

Let $u = \cos x$, so $du = -\sin x\,dx$. When $x = 0$, $u = 1$; when $x = \pi$, $u = -1$. Then

$$\int_0^\pi e^{-\cos x}\sin x\,dx = \int_1^{-1} e^{-u}(-du) = \int_{-1}^{1} e^{-u}\,du = \left[-e^{-u}\right]_{-1}^{1} = -e^{-1} + e.$$

Hence

$$\boxed{e - \frac{1}{e}}.$$
