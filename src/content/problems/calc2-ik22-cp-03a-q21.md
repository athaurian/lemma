---
id: "calc2-ik22-cp-03a-q21"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 21
question_label: "1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q21.py"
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

1. $\sum_{n=1}^{\infty} \frac{1+2^n}{3^n}$

## Hint

Split the sum into two geometric series.

## Solution

Split the sum:

$$\sum_{n=1}^{\infty}\frac{1+2^n}{3^n} = \sum_{n=1}^{\infty}\left(\frac{1}{3}\right)^n + \sum_{n=1}^{\infty}\left(\frac{2}{3}\right)^n.$$

Both are geometric series with ratios of absolute value below $1$, so both converge, with

$$\sum_{n=1}^{\infty}\left(\frac{1}{3}\right)^n = \frac{\frac{1}{3}}{1-\frac{1}{3}} = \frac{1}{2}, \qquad \sum_{n=1}^{\infty}\left(\frac{2}{3}\right)^n = \frac{\frac{2}{3}}{1-\frac{2}{3}} = 2.$$

Hence the series converges and

$$\sum_{n=1}^{\infty}\frac{1+2^n}{3^n} = \frac{1}{2} + 2 = \frac{5}{2}.$$