---
id: "calc2-npc-lp-03-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-3}^{3} -\frac{1}{\sqrt{x}} \, dx$$

## Hint

Check the domain first: $\sqrt{x}$ is real only for $x \ge 0$.

## Solution

The integrand $-\frac{1}{\sqrt{x}}$ is real only for $x>0$. On $[-3,0)$ the expression $\sqrt{x}$ is not a real number, so the integral over $[-3,3]$ is not defined as a real improper integral and does not converge in the usual sense.

On the part where the integrand is defined, the only singularity is $x=0$ from the right, with $p=\frac{1}{2}<1$, and

$$\int_{0}^{3} -x^{-1/2}\,dx = \left[-2\sqrt{x}\right]_{0}^{3} = -2\sqrt{3}.$$

So the integral on $(0,3]$ converges to $-2\sqrt{3}$, but the integral as printed over $[-3,3]$ is not defined and is not convergent.
