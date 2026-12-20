---
id: "calc2-ik22-cp-03a-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 30
question_label: "10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q30.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03A - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (21-23 Februari 2023)."
  - "Printed numbering restarts at 1 in the Soal Deret Tak Hingga section, so question_number 21-40 follows document order while question_label keeps the printed number."
---

## Problem

Selidiki kekonvergenan deret berikut ini dengan menggunakan metode integral test.

10. $\sum_{n=1}^{\infty} n e^{-3n^2}$

## Hint

Take $f(x) = x e^{-3x^2}$ and integrate by substitution with $u = x^2$.

## Solution

Let $f(x) = x e^{-3x^2}$. It is positive and continuous for $x \ge 1$, and

$$f'(x) = e^{-3x^2}(1 - 6x^2) < 0 \quad \text{for } x \ge 1,$$

so $f$ is decreasing on $[1, \infty)$. With $u = x^2$, $du = 2x\,dx$, and

$$\int_1^{\infty} x e^{-3x^2}\,dx = \left[-\frac{1}{6}e^{-3x^2}\right]_1^{\infty} = \frac{1}{6e^3}.$$

The integral converges, so by the integral test the series $\sum_{n=1}^{\infty} n e^{-3n^2}$ converges.