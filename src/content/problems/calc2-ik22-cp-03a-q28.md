---
id: "calc2-ik22-cp-03a-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 28
question_label: "8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q28.py"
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

8. $\sum_{n=0}^{\infty} \frac{(x-2)^n}{3^n}$

## Hint

It is geometric with ratio $\frac{x-2}{3}$.

## Solution

This is geometric with ratio $r = \frac{x-2}{3}$. It converges exactly when

$$\left|\frac{x-2}{3}\right| < 1 \iff |x-2| < 3 \iff -1 < x < 5.$$

For those $x$,

$$\sum_{n=0}^{\infty}\frac{(x-2)^n}{3^n} = \frac{1}{1-\frac{x-2}{3}} = \frac{3}{3-(x-2)} = \frac{3}{5-x}.$$