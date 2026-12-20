---
id: "calc2-ik22-cp-03a-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 36
question_label: "16"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q36.py"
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

16. $\sum_{n=1}^{\infty} \frac{n}{5n^2-4}$

## Hint

Compare with the harmonic series by bounding the denominator from above.

## Solution

For $n \ge 1$, $5n^2 - 4 < 5n^2$, hence

$$\frac{n}{5n^2-4} > \frac{n}{5n^2} = \frac{1}{5n}.$$

The harmonic series $\sum_{n=1}^{\infty}\frac{1}{n}$ diverges, so by the ordinary comparison test the series $\sum_{n=1}^{\infty}\frac{n}{5n^2-4}$ diverges.