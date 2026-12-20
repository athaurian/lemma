---
id: "calc2-ik22-cp-03a-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 29
question_label: "9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q29.py"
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

9. $\sum_{n=1}^{\infty} \frac{n^2}{e^n}$

## Hint

Take $f(x) = x^2 e^{-x}$, check that it is decreasing past a point, and compute $\int_1^{\infty} f(x)\,dx$.

## Solution

Let $f(x) = x^2 e^{-x}$. It is positive and continuous for $x \ge 1$, and

$$f'(x) = (2x - x^2)e^{-x} = x(2-x)e^{-x} \le 0 \quad \text{for } x \ge 2,$$

so $f$ is decreasing on $[2, \infty)$. The improper integral converges:

$$\int_1^{\infty} x^2 e^{-x}\,dx = \left[-e^{-x}(x^2+2x+2)\right]_1^{\infty} = \frac{5}{e}.$$

By the integral test, the series $\sum_{n=1}^{\infty}\frac{n^2}{e^n}$ converges.