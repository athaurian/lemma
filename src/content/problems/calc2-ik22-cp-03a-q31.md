---
id: "calc2-ik22-cp-03a-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 31
question_label: "11"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q31.py"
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

11. $\sum_{n=2}^{\infty} \frac{1}{n\ln(n)}$

## Hint

Take $f(x) = \frac{1}{x\ln x}$ and substitute $u = \ln x$.

## Solution

Let $f(x) = \frac{1}{x\ln x}$. It is positive and continuous for $x \ge 2$, and decreasing there because $x\ln x$ is increasing. With $u = \ln x$, $du = \frac{dx}{x}$, so

$$\int_2^{\infty} \frac{dx}{x\ln x} = \int_{\ln 2}^{\infty} \frac{du}{u} = \left[\ln u\right]_{\ln 2}^{\infty} = \infty.$$

The integral diverges, so by the integral test the series $\sum_{n=2}^{\infty}\frac{1}{n\ln(n)}$ diverges.