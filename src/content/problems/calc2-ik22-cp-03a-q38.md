---
id: "calc2-ik22-cp-03a-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 38
question_label: "18"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q38.py"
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

18. $\sum_{n=1}^{\infty} \frac{5}{3n+2}$

## Hint

Bound the denominator from above to get a multiple of $\frac{1}{n}$.

## Solution

For $n \ge 1$, $3n + 2 \le 3n + 3n = 6n$, hence

$$\frac{5}{3n+2} \ge \frac{5}{6n}.$$

The harmonic series $\sum_{n=1}^{\infty}\frac{1}{n}$ diverges, so $\sum_{n=1}^{\infty}\frac{5}{6n}$ diverges, and by the ordinary comparison test $\sum_{n=1}^{\infty}\frac{5}{3n+2}$ diverges.