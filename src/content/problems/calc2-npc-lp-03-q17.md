---
id: "calc2-npc-lp-03-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{1} \frac{\ln(x)}{\sqrt{x}} \, dx$$

## Hint

Integrate by parts with $u=\ln x$ and $dv=x^{-1/2}\,dx$.

## Solution

The integrand is unbounded at $x=0$. With $u=\ln x$ and $dv=x^{-1/2}\,dx$, we get $v=2\sqrt{x}$ and

$$\int \frac{\ln x}{\sqrt{x}}\,dx = 2\sqrt{x}\ln x - \int 2\sqrt{x}\cdot\frac{1}{x}\,dx = 2\sqrt{x}\ln x - 4\sqrt{x}.$$

Then

$$\int_{0}^{1} \frac{\ln x}{\sqrt{x}}\,dx = \left[2\sqrt{x}\ln x - 4\sqrt{x}\right]_{0}^{1} = (0-4) - \lim_{a \to 0^{+}}(2\sqrt{a}\ln a - 4\sqrt{a}) = -4 - 0 = -4.$$

The integral is convergent with value $-4$.
