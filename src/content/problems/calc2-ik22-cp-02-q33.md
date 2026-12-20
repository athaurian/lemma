---
id: "calc2-ik22-cp-02-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 33
question_label: "13"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q33.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{1}^{\infty} \frac{1}{x^{2}+x}\,dx$$

## Hint

Partial fractions: $\frac{1}{x^{2}+x} = \frac{1}{x} - \frac{1}{x+1}$.

## Solution

Partial fractions: $\frac{1}{x^{2}+x} = \frac{1}{x} - \frac{1}{x+1}$. Then

$$\int_{1}^{b} \frac{dx}{x^{2}+x} = \left[\ln\left(\frac{x}{x+1}\right)\right]_{1}^{b} = \ln\left(\frac{b}{b+1}\right) - \ln\left(\frac{1}{2}\right) \to 0 + \ln 2 = \ln 2.$$

The integral converges to $\ln 2$.
