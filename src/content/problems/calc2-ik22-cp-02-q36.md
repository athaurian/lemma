---
id: "calc2-ik22-cp-02-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 36
question_label: "16"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q36.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{e}^{\infty} \frac{1}{x\left(\ln x\right)^{3}}\,dx$$

## Hint

Substitute $u = \ln(x)$.

## Solution

Substitute $u = \ln(x)$, $du = \frac{dx}{x}$. The bounds become $u = 1$ at $x = e$, and $u \to \infty$ with $x$:

$$\int_{e}^{\infty} \frac{dx}{x\left(\ln x\right)^{3}} = \int_{1}^{\infty} u^{-3}\,du = \left[-\frac{1}{2u^{2}}\right]_{1}^{\infty} = \frac{1}{2}.$$

The integral converges to $\frac{1}{2}$.
