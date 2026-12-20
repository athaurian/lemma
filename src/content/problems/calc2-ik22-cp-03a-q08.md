---
id: "calc2-ik22-cp-03a-q08"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03A - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (21-23 Februari 2023)."
---

## Problem

Tuliskan formula eksplisit $a_n$ untuk barisan berikut, dan periksa apakah konvergen atau divergen.

8. $1,\ \frac{2}{2^2-1^2},\ \frac{2}{3^2-2^2},\ \frac{2}{4^2-3^2},\ \ldots$

## Hint

Simplify each denominator with $n^2-(n-1)^2 = 2n-1$, and treat the first term separately.

## Solution

For $n \ge 2$ the $n$-th term is

$$a_n = \frac{2}{n^2-(n-1)^2} = \frac{2}{2n-1},$$

and the first term is $a_1 = 1$. Since

$$\lim_{n\to\infty} \frac{2}{2n-1} = 0,$$

the tail tends to $0$, so $a_n \to 0$ and the sequence converges to $0$.