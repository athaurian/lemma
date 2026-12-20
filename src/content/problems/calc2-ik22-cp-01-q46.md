---
id: "calc2-ik22-cp-01-q46"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 46
question_label: "23"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q46.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Soal Integral section. The paper numbers this section 1-23 separately from Soal Turunan, which makes question_label repeat the other section's labels."
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
  - "No elementary antiderivative exists for the integrand. The answer is the numerically evaluated value."
---

## Problem

Carilah:

$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} x^{2}\sin^{2}(x^{3})\cos^{3}(x)\,dx$$

## Hint

The integrand is even on a symmetric interval. No elementary antiderivative exists, which points to a numerical evaluation by series expansion or quadrature.

## Solution

The integrand is even, since $x^{2}$, $\sin^{2}(x^{3})$ and $\cos^{3}(x)$ are all even. Therefore

$$I = 2\int_{0}^{\pi/2} x^{2}\sin^{2}(x^{3})\cos^{3}(x)\,dx.$$

No elementary antiderivative exists for this integrand. A convergent route is to expand both factors as Taylor series about $0$ and integrate term by term. On $[0, \pi/2]$ both series converge uniformly, which justifies the term-by-term integration. Summing the resulting terms numerically gives

$$I \approx 0.0966710261,$$

with

$$I = 0.0966710260765030\ldots$$

High-precision quadrature (mpmath) confirms the value.
