---
id: "calc2-npc-lp-02-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 22
question_label: "1"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_1^\infty \frac{1}{x^3}\,dx$$

## Hint

This is a $p$-integral with $p = 3 > 1$. Evaluate it as the limit of $\int_1^R$.

## Solution

$$\int_1^\infty \frac{1}{x^3}\,dx = \lim_{R\to\infty}\int_1^R x^{-3}\,dx = \lim_{R\to\infty}\left[-\frac{1}{2x^2}\right]_1^R = \lim_{R\to\infty}\left(-\frac{1}{2R^2}+\frac{1}{2}\right) = \frac{1}{2}.$$

The integral is convergent with value $\boxed{\frac{1}{2}}$.
