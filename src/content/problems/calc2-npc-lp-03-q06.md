---
id: "calc2-npc-lp-03-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{1} \ln(x) \, dx$$

## Hint

Integrate by parts, then take the limit $x\ln x \to 0$ as $x \to 0^{+}$.

## Solution

The integrand is unbounded at $x=0$. Integrating by parts with $u=\ln x$ and $dv=dx$,

$$\int \ln x \, dx = x\ln x - x.$$

Then

$$\int_{0}^{1} \ln x \, dx = \left[x\ln x - x\right]_{0}^{1} = (0-1) - \lim_{a \to 0^{+}} (a\ln a - a) = -1 - 0 = -1.$$

The limit uses $\lim_{a \to 0^{+}} a\ln a = 0$. The integral is convergent with value $-1$.
