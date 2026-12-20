---
id: "calc2-npc-lp-02-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 37
question_label: "16"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty x e^{-x^2}\,dx$$

## Hint

Substitute $u = x^2$.

## Solution

With $u = x^2$ and $du = 2x\,dx$,

$$\int_0^\infty x e^{-x^2}\,dx = \frac{1}{2}\int_0^\infty e^{-u}\,du = \frac{1}{2}\left[-e^{-u}\right]_0^\infty = \boxed{\frac{1}{2}}.$$

The integral is convergent.
