---
id: "calc2-npc-lp-03-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-1}^{8} \frac{1}{\sqrt[3]{x}} \, dx$$

## Hint

The singularity is at $x=0$. Split the integral there and use the real cube root.

## Solution

The integrand $x^{-1/3}$ is unbounded at $x=0$, which lies inside $[-1,8]$. Here $p=\frac{1}{3}<1$, so both pieces converge. With the real cube root, $x^{2/3} = |x|^{2/3}$ and $\int x^{-1/3}\,dx = \frac{3}{2}x^{2/3}$:

$$\int_{-1}^{0} x^{-1/3}\,dx = \frac{3}{2}(0-1) = -\frac{3}{2},$$

$$\int_{0}^{8} x^{-1/3}\,dx = \frac{3}{2}(4-0) = 6.$$

Therefore

$$\int_{-1}^{8} \frac{1}{\sqrt[3]{x}} \, dx = -\frac{3}{2} + 6 = \frac{9}{2}.$$
