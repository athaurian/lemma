---
id: "calc2-npc-lp-02-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 28
question_label: "7"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_4^\infty \frac{x}{(x^2+1)^2}\,dx$$

## Hint

Substitute $u = x^2+1$.

## Solution

With $u = x^2+1$ and $du = 2x\,dx$,

$$\int_4^\infty \frac{x}{(x^2+1)^2}\,dx = \frac{1}{2}\int_{17}^\infty u^{-2}\,du = \frac{1}{2}\left[-\frac{1}{u}\right]_{17}^\infty = \boxed{\frac{1}{34}}.$$

The integral is convergent.
