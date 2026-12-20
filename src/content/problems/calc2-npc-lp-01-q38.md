---
id: "calc2-npc-lp-01-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 38
question_label: "18"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan nilai dari integral tentu berikut:

$$\int_0^{16} \frac{1}{\sqrt{x}\,\sec\sqrt{x}}\,dx$$

## Hint

Since $\frac{1}{\sec\theta} = \cos\theta$, the integrand simplifies to $\frac{\cos\sqrt{x}}{\sqrt{x}}$; substitute $u = \sqrt{x}$.

## Solution

Because $\sec\sqrt{x} = \frac{1}{\cos\sqrt{x}}$,

$$\frac{1}{\sqrt{x}\,\sec\sqrt{x}} = \frac{\cos\sqrt{x}}{\sqrt{x}}.$$

Let $u = \sqrt{x}$, so $du = \frac{dx}{2\sqrt{x}}$. When $x = 0$, $u = 0$; when $x = 16$, $u = 4$. Then

$$\int_0^{16}\frac{\cos\sqrt{x}}{\sqrt{x}}\,dx = 2\int_0^4\cos u\,du = 2\left[\sin u\right]_0^4 = \boxed{2\sin 4}.$$
