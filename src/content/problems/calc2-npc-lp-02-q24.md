---
id: "calc2-npc-lp-02-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 24
question_label: "3"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-\infty}^\infty \frac{x}{x^2+1}\,dx$$

## Hint

Split at $0$ and examine each half. An odd integrand can still give a divergent improper integral.

## Solution

For $R>0$,

$$\int_0^R \frac{x}{x^2+1}\,dx = \left[\frac{1}{2}\ln(x^2+1)\right]_0^R = \frac{1}{2}\ln(R^2+1) \to \infty.$$

One half already diverges, so the improper integral is divergent. (Its Cauchy principal value is $0$ by oddness, but that is not the value of the improper integral.)
