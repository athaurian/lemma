---
id: "calc2-ik22-cp-02-q39"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 39
question_label: "19"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q39.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-1}^{0} \frac{e^{\frac{1}{x}}}{x^{3}}\,dx$$

## Hint

Substitute $u = \frac{1}{x}$.

## Solution

Substitute $u = \frac{1}{x}$, so $du = -\frac{dx}{x^{2}}$ and $\frac{dx}{x^{3}} = -u\,du$. The bounds become $u = -1$ at $x = -1$, and $u \to -\infty$ as $x \to 0^{-}$:

$$\int_{-1}^{0} \frac{e^{\frac{1}{x}}}{x^{3}}\,dx = \int_{-\infty}^{-1} u e^{u}\,du = \left[e^{u}(u-1)\right]_{-\infty}^{-1} = -2e^{-1} - 0 = -\frac{2}{e}.$$

The integral converges to $-\frac{2}{e}$.
