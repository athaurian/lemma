---
id: "calc2-ik22-cp-03a-q22"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 22
question_label: "2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q22.py"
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

Periksa apakah deret berikut konvergen atau divergen. Jika konvergen, carilah jumlahnya.

2. $\sum_{n=1}^{\infty} \ln\left(\frac{n^2+1}{2n^2+1}\right)$

## Hint

Compute the limit of the general term first.

## Solution

The general term is

$$a_n = \ln\frac{n^2+1}{2n^2+1} = \ln\frac{1+\frac{1}{n^2}}{2+\frac{1}{n^2}}.$$

As $n\to\infty$ the argument tends to $\frac{1}{2}$, so

$$\lim_{n\to\infty} a_n = \ln\frac{1}{2} = -\ln 2 \neq 0.$$

The terms do not tend to $0$, hence the series diverges by the $n$-th term test.