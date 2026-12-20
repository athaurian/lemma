---
id: "calc2-npc-lp-03-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{3}^{6} \frac{1}{\sqrt{x-3}} \, dx$$

## Hint

Apply the $p$-test at the lower endpoint: $\int_{0}^{a} x^{-p}\,dx$ converges when $p<1$.

## Solution

The only singular point is $x=3$, where the integrand behaves like $(x-3)^{-1/2}$. With $p=\frac{1}{2}<1$ the integral converges. Since

$$\int \frac{dx}{\sqrt{x-3}} = 2\sqrt{x-3},$$

we get

$$\int_{3}^{6} \frac{dx}{\sqrt{x-3}} = \left[2\sqrt{x-3}\right]_{3}^{6} = 2\sqrt{3} - 0 = 2\sqrt{3}.$$
