---
id: "calc2-ik22-cp-03a-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03A - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (21-23 Februari 2023)."
---

## Problem

Periksa apakah barisan berikut konvergen atau divergen. Jika konvergen, carilah limitnya.

17. $a_n = \frac{3+5n^2}{n+n^2}$

## Hint

Divide numerator and denominator by $n^2$.

## Solution

Dividing by $n^2$,

$$a_n = \frac{3+5n^2}{n+n^2} = \frac{\frac{3}{n^2}+5}{\frac{1}{n}+1}.$$

As $n\to\infty$ the fractions $\frac{3}{n^2}$ and $\frac{1}{n}$ tend to $0$, hence

$$\lim_{n\to\infty} a_n = \frac{5}{1} = 5.$$

The sequence converges to $5$.