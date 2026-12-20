---
id: "calc2-npc-lp-03-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 21
question_label: "21"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{1} x^{-2} \, dx$$

## Hint

$p$-test with $p=2$ at the lower endpoint.

## Solution

The integrand $x^{-2}$ is unbounded at $x=0$. Since $p=2 \ge 1$, the integral diverges. Directly,

$$\int_{0}^{1} x^{-2}\,dx = \left[-\frac{1}{x}\right]_{0}^{1} = -1 - \lim_{a \to 0^{+}}\left(-\frac{1}{a}\right) = -1 + \infty = \infty.$$
