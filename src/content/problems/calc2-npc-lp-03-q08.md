---
id: "calc2-npc-lp-03-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{1} \frac{e^{1/x}}{x^{2}} \, dx$$

## Hint

Substitute $u=1/x$, which turns the integrand into a pure exponential.

## Solution

The integrand is unbounded at $x=0$. Let $u=1/x$, so $du=-\frac{dx}{x^{2}}$ and $\frac{dx}{x^{2}}=-du$. As $x$ goes from $0$ to $1$, $u$ goes from $\infty$ to $1$:

$$\int_{0}^{1} \frac{e^{1/x}}{x^{2}}\,dx = \int_{\infty}^{1} e^{u}(-du) = \int_{1}^{\infty} e^{u}\,du = \lim_{M \to \infty}(e^{M}-e) = \infty.$$

The integral is divergent.
