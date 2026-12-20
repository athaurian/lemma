---
id: "calc2-npc-lp-03-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{1} \frac{\ln(x)}{x} \, dx$$

## Hint

Substitute $u=\ln x$.

## Solution

The integrand is unbounded at $x=0$. With $u=\ln x$ and $du=\frac{dx}{x}$,

$$\int \frac{\ln x}{x}\,dx = \frac{1}{2}(\ln x)^{2}.$$

As $x \to 0^{+}$ we have $(\ln x)^{2} \to \infty$, so

$$\int_{0}^{1} \frac{\ln x}{x}\,dx = \frac{1}{2}(0)^{2} - \lim_{a \to 0^{+}}\frac{1}{2}(\ln a)^{2} = -\infty.$$

The integral is divergent.
