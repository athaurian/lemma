---
id: "calc2-npc-lp-02-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 40
question_label: "19"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{2026x}{(x^2+1)^{1014}}\,dx$$

## Hint

Substitute $u = x^2+1$.

## Solution

With $u = x^2+1$ and $du = 2x\,dx$,

$$\int_0^\infty \frac{2026x}{(x^2+1)^{1014}}\,dx = 1013\int_1^\infty u^{-1014}\,du = 1013\left[\frac{u^{-1013}}{-1013}\right]_1^\infty = \boxed{1}.$$

The integral is convergent.
