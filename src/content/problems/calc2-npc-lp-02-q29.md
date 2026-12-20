---
id: "calc2-npc-lp-02-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 29
question_label: "8"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^1 x^{-2}(1-x)^{-2}\,dx$$

## Hint

Examine the behavior near the endpoints $x=0$ and $x=1$.

## Solution

Near $x=0$, $(1-x)^{-2} \to 1$, so the integrand behaves like $x^{-2}$. Since

$$\int_\varepsilon^{1/2} x^{-2}\,dx = \frac{1}{\varepsilon}-2 \to \infty \quad (\varepsilon \to 0^+),$$

the integral diverges at $0$ (and similarly at $1$). Hence the integral is divergent.
