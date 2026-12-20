---
id: "calc2-ik22-cp-03a-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 40
question_label: "20"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q40.py"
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

Selidiki kekonvergenan deret berikut ini dengan menggunakan metode ordinary comparison test.

20. $\sum_{n=1}^{\infty} \frac{4^{n+1}}{3^n-2}$

## Hint

Drop the $2$ in the denominator and compare with a geometric series whose ratio exceeds $1$.

## Solution

Since $3^n - 2 < 3^n$,

$$\frac{4^{n+1}}{3^n-2} > \frac{4^{n+1}}{3^n} = 4\left(\frac{4}{3}\right)^n.$$

The geometric series $\sum_{n=1}^{\infty}\left(\frac{4}{3}\right)^n$ diverges because $\frac{4}{3} > 1$, so by the ordinary comparison test $\sum_{n=1}^{\infty}\frac{4^{n+1}}{3^n-2}$ diverges. Equivalently, the terms grow without bound.