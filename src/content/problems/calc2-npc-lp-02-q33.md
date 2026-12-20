---
id: "calc2-npc-lp-02-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 33
question_label: "12"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{\exp\left(\frac{1}{x}\right)}{x^2}\,dx$$

## Hint

Substitute $u = 1/x$ and watch the direction of the bounds.

## Solution

With $u = 1/x$ and $du = -dx/x^2$, as $x \to 0^+$ we get $u \to \infty$, and as $x \to \infty$ we get $u \to 0$:

$$\int_0^\infty \frac{e^{1/x}}{x^2}\,dx = \int_\infty^0 e^u(-du) = \int_0^\infty e^u\,du = \left[e^u\right]_0^\infty = \infty.$$

The integral is divergent.
