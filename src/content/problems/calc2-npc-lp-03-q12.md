---
id: "calc2-npc-lp-03-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{e} x^{4}\ln(x) \, dx$$

## Hint

Integrate by parts with $u=\ln x$ and $dv=x^{4}\,dx$.

## Solution

The integrand has a singularity at $x=0$, where $x^{4}\ln x \to 0$, so it is integrable there. Integrating by parts with $u=\ln x$ and $dv=x^{4}\,dx$ gives $v=\frac{x^{5}}{5}$ and

$$\int x^{4}\ln x \, dx = \frac{x^{5}}{5}\ln x - \int \frac{x^{4}}{5}\,dx = \frac{x^{5}}{5}\ln x - \frac{x^{5}}{25}.$$

Then

$$\int_{0}^{e} x^{4}\ln x \, dx = \left(\frac{e^{5}}{5} - \frac{e^{5}}{25}\right) - \lim_{a \to 0^{+}}\left(\frac{a^{5}}{5}\ln a - \frac{a^{5}}{25}\right) = \frac{4e^{5}}{25} - 0 = \frac{4e^{5}}{25}.$$

The integral is convergent.
