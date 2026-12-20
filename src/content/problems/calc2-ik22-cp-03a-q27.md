---
id: "calc2-ik22-cp-03a-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 27
question_label: "7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q27.py"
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

Tentukan nilai-nilai x sehingga deret berikut konvergen. Tentukan juga jumlah dari deret untuk nilai-nilai tersebut.

7. $\sum_{n=1}^{\infty} (-5)^n x^n$

## Hint

This is a geometric series in the variable with ratio $-5x$.

## Solution

The series is geometric with ratio $r = -5x$. It converges exactly when

$$|r| = 5|x| < 1 \iff |x| < \frac{1}{5},$$

that is, for $-\frac{1}{5} < x < \frac{1}{5}$. For those values of $x$,

$$\sum_{n=1}^{\infty}(-5x)^n = \frac{-5x}{1-(-5x)} = -\frac{5x}{1+5x}.$$