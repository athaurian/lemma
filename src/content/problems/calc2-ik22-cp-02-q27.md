---
id: "calc2-ik22-cp-02-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 27
question_label: "7"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q27.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{100}^{\infty} \frac{2x}{\sqrt{x^{2}+4}}\,dx$$

## Hint

Substitute $u = x^{2}+4$ and take the upper bound to infinity.

## Solution

Substitute $u = x^{2} + 4$, $du = 2x\,dx$:

$$\int_{100}^{b} \frac{2x}{\sqrt{x^{2}+4}}\,dx = \left[2\sqrt{x^{2}+4}\right]_{100}^{b} = 2\sqrt{b^{2}+4} - 2\sqrt{10004},$$

which is unbounded as $b \to \infty$. The integral diverges.
