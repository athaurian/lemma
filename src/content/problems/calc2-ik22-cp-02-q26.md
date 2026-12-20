---
id: "calc2-ik22-cp-02-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 26
question_label: "6"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q26.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The radicand 16-4x^2 is negative on the whole interval, and the real cube root is used. The integrand is continuous there, making the integral an ordinary definite integral."
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{\sqrt{5}}^{\sqrt{8}} \frac{2}{\left(16-4x^{2}\right)^{\frac{1}{3}}}\,dx$$

## Hint

Check the sign of $16-4x^{2}$ on the interval. The denominator is never zero.

## Solution

On $\left[\sqrt{5}, \sqrt{8}\right]$ we have $5 \le x^{2} \le 8$, which gives $16 - 4x^{2} \le -4 < 0$. The denominator is never zero, and the real cube root of a negative number is negative and continuous, so the integrand is continuous on the whole interval. Therefore the integral is an ordinary definite integral and converges. Its value,

$$\int_{\sqrt{5}}^{\sqrt{8}} \frac{2}{\left(16-4x^{2}\right)^{\frac{1}{3}}}\,dx \approx -0.5721369053,$$

is computed numerically.
