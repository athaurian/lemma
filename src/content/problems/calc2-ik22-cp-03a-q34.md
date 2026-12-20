---
id: "calc2-ik22-cp-03a-q34"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 34
question_label: "14"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q34.py"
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

14. $\sum_{n=1}^{\infty} \frac{1}{(2n+1)^3}$

## Hint

Take $f(x) = (2x+1)^{-3}$ and integrate by substitution with $u = 2x+1$.

## Solution

Let $f(x) = \frac{1}{(2x+1)^3}$. For $x \ge 1$ it is positive, continuous, and decreasing. With $u = 2x+1$, $du = 2\,dx$,

$$\int_1^{\infty}\frac{dx}{(2x+1)^3} = \left[-\frac{1}{4(2x+1)^2}\right]_1^{\infty} = \frac{1}{4\cdot 3^2} = \frac{1}{36}.$$

The integral converges, so by the integral test the series $\sum_{n=1}^{\infty}\frac{1}{(2n+1)^3}$ converges.