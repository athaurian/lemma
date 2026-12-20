---
id: "calc2-npc-lp-03-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{1}^{5} \frac{x}{x^{2}-4} \, dx$$

## Hint

The denominator is zero at $x=2$, inside the interval. Compare with $\frac{1}{x-2}$.

## Solution

$$x^{2}-4 = (x-2)(x+2),$$

so $x=2$ is an interior singular point of $[1,5]$. Near $x=2$,

$$\frac{x}{x^{2}-4} = \frac{x}{(x-2)(x+2)} \sim \frac{2}{4(x-2)} = \frac{1}{2(x-2)}.$$

This is a $p=1$ singularity, so the pieces $\int_{1}^{2}$ and $\int_{2}^{5}$ both diverge logarithmically. Indeed the antiderivative $\frac{1}{2}\ln|x^{2}-4|$ has limit $-\infty$ at $x=2$. The integral is divergent.
