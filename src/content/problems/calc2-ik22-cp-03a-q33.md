---
id: "calc2-ik22-cp-03a-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 33
question_label: "13"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q33.py"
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

13. $\sum_{n=1}^{\infty} \frac{1}{\sqrt[5]{n}}$

## Hint

Write the term as $n^{-1/5}$ and integrate the power.

## Solution

The term is $\frac{1}{\sqrt[5]{n}} = n^{-1/5}$. The function $f(x) = x^{-1/5}$ is positive and continuous for $x \ge 1$, and it is decreasing there.

$$\int_1^{\infty} x^{-1/5}\,dx = \left[\frac{5}{4}x^{4/5}\right]_1^{\infty} = \infty.$$

The integral diverges, so by the integral test the series $\sum_{n=1}^{\infty}\frac{1}{\sqrt[5]{n}}$ diverges.