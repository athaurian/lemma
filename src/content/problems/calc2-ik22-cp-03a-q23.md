---
id: "calc2-ik22-cp-03a-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 23
question_label: "3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q23.py"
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

3. $\sum_{n=1}^{\infty} \frac{(-3)^{n-1}}{4^n}$

## Hint

Write it as a constant times a geometric series.

## Solution

$$\sum_{n=1}^{\infty}\frac{(-3)^{n-1}}{4^n} = \frac{1}{4}\sum_{n=1}^{\infty}\left(-\frac{3}{4}\right)^{n-1} = \frac{1}{4}\cdot\frac{1}{1-\left(-\frac{3}{4}\right)} = \frac{1}{4}\cdot\frac{4}{7} = \frac{1}{7}.$$

The ratio $-\frac{3}{4}$ has absolute value below $1$, so the series converges and its sum is $\frac{1}{7}$.