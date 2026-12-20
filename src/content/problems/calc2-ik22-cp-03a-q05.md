---
id: "calc2-ik22-cp-03a-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q05.py"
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

5. $\frac{1}{2-\frac{1}{2}},\ \frac{2}{3-\frac{1}{3}},\ \frac{3}{4-\frac{1}{4}},\ \frac{4}{5-\frac{1}{5}},\ \ldots$

## Hint

Simplify the denominator of the $n$-th term by writing $(n+1) - \frac{1}{n+1}$ as one fraction.

## Solution

The $n$-th term is

$$a_n = \frac{n}{(n+1) - \frac{1}{n+1}} = \frac{n}{\frac{(n+1)^2 - 1}{n+1}} = \frac{n(n+1)}{(n+1)^2 - 1} = \frac{n(n+1)}{n^2 + 2n} = \frac{n(n+1)}{n(n+2)} = \frac{n+1}{n+2}.$$

Therefore

$$\lim_{n\to\infty} a_n = \lim_{n\to\infty} \frac{n+1}{n+2} = 1,$$

and the sequence converges to $1$.