---
id: "calc2-npc-lp-03-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-3}^{0} \frac{x}{9-x^{2}} \, dx$$

## Hint

The singularity is at the lower endpoint $x=-3$. Compare with $\frac{1}{x+3}$.

## Solution

$$9-x^{2} = (3-x)(3+x),$$

so the integrand is unbounded at $x=-3$. Near $x=-3$,

$$\frac{x}{9-x^{2}} \sim \frac{-3}{6(x+3)} = -\frac{1}{2(x+3)}.$$

This is a $p=1$ singularity, so the integral diverges. The antiderivative $-\frac{1}{2}\ln|9-x^{2}|$ has limit $+\infty$ as $x \to -3^{+}$, which means the integral equals $-\infty$.
