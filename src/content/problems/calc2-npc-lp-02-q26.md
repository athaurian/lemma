---
id: "calc2-npc-lp-02-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 26
question_label: "5"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-\infty}^\infty 2x^2 e^{-x^3}\,dx$$

## Hint

The antiderivative is $-\frac{2}{3}e^{-x^3}$. Check each tail separately.

## Solution

$$\int 2x^2 e^{-x^3}\,dx = -\frac{2}{3}e^{-x^3}.$$

On $[0,\infty)$: $-\frac{2}{3}e^{-x^3} \to 0$ as $x \to \infty$, and at $0$ it equals $-\frac{2}{3}$, so this half equals $\frac{2}{3}$.

On $(-\infty,0]$: as $x \to -\infty$, $-x^3 \to +\infty$, so $e^{-x^3} \to \infty$ and $-\frac{2}{3}e^{-x^3} \to -\infty$. This half diverges, so the integral is divergent.
