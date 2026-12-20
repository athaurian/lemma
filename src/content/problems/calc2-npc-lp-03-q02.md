---
id: "calc2-npc-lp-03-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{4} \frac{1}{x^{2}-4x+3} \, dx$$

## Hint

Factor the denominator. Both roots lie inside the interval.

## Solution

$$x^{2}-4x+3 = (x-1)(x-3),$$

so the integrand has infinite discontinuities at $x=1$ and $x=3$, both interior points of $[0,4]$. Near $x=1$,

$$\frac{1}{(x-1)(x-3)} \sim \frac{1}{(1-3)(x-1)} = -\frac{1}{2(x-1)}.$$

Since $\int_{1}^{a} \frac{dx}{x-1}$ diverges logarithmically for every $a>1$, the piece $\int_{1}^{2}$ diverges. One divergent piece is enough, so the whole integral is divergent.
