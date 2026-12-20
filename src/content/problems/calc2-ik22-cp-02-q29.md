---
id: "calc2-ik22-cp-02-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 29
question_label: "9"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q29.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{2}^{\infty} e^{-5p}\,dp$$

## Hint

Integrate the exponential and take the limit at infinity.

## Solution

$$\int_{2}^{\infty} e^{-5p}\,dp = \lim_{b \to \infty} \left[-\frac{1}{5}e^{-5p}\right]_{2}^{b} = 0 + \frac{1}{5}e^{-10} = \frac{e^{-10}}{5}.$$

The integral converges to $\frac{e^{-10}}{5}$.
