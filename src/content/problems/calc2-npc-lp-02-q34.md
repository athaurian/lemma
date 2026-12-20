---
id: "calc2-npc-lp-02-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 34
question_label: "13"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{1}{(x+1)^2}\,dx$$

## Hint

Use the direct antiderivative $-\frac{1}{x+1}$.

## Solution

$$\int_0^\infty \frac{dx}{(x+1)^2} = \left[-\frac{1}{x+1}\right]_0^\infty = 0+1 = \boxed{1}.$$

The integral is convergent.
