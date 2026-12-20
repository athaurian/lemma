---
id: "calc2-npc-lp-02-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 32
question_label: "11"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_1^\infty \frac{1}{x^4}\,dx$$

## Hint

This is a $p$-integral with $p = 4 > 1$.

## Solution

$$\int_1^\infty x^{-4}\,dx = \left[-\frac{1}{3x^3}\right]_1^\infty = \boxed{\frac{1}{3}}.$$

The integral is convergent.
