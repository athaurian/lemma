---
id: "calc2-npc-lp-03-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{2} \frac{1}{\sqrt{x}} \, dx$$

## Hint

$p$-test with $p=\frac{1}{2}$ at the lower endpoint.

## Solution

The integrand $x^{-1/2}$ is unbounded at $x=0$. Since $p=\frac{1}{2}<1$, the integral converges, and

$$\int_{0}^{2} x^{-1/2}\,dx = \left[2\sqrt{x}\right]_{0}^{2} = 2\sqrt{2}.$$
