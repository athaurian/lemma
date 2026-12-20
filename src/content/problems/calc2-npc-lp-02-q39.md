---
id: "calc2-npc-lp-02-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 39
question_label: "18"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_e^\infty \frac{1}{x(\ln(x))^2}\,dx$$

## Hint

Substitute $u = \ln x$.

## Solution

With $u = \ln x$ and $du = dx/x$, the lower bound $x = e$ gives $u = 1$:

$$\int_e^\infty \frac{dx}{x(\ln x)^2} = \int_1^\infty u^{-2}\,du = \left[-\frac{1}{u}\right]_1^\infty = \boxed{1}.$$

The integral is convergent.
