---
id: "calc2-npc-lp-02-q41"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 41
question_label: "20"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q41.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-\infty}^\infty \frac{e^{-x^2}}{1+e^{2x}}\,dx$$

## Hint

Call the integral $I$. Substitute $x \mapsto -x$ in $I$ and add the two expressions.

## Solution

Let $I = \int_{-\infty}^\infty \frac{e^{-x^2}}{1+e^{2x}}\,dx$. Under $x \mapsto -x$,

$$I = \int_{-\infty}^\infty \frac{e^{-x^2}}{1+e^{-2x}}\,dx = \int_{-\infty}^\infty \frac{e^{-x^2}e^{2x}}{1+e^{2x}}\,dx.$$

Adding the two forms,

$$2I = \int_{-\infty}^\infty e^{-x^2}\frac{1+e^{2x}}{1+e^{2x}}\,dx = \int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi},$$

so $I = \boxed{\frac{\sqrt{\pi}}{2}}$. The integral is convergent, since the integrand is bounded by $e^{-x^2}$.
