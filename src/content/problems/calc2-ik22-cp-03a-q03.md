---
id: "calc2-ik22-cp-03a-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q03.py"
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

3. $1-\frac{1}{2},\ \frac{1}{2}-\frac{1}{3},\ \frac{1}{3}-\frac{1}{4},\ \frac{1}{4}-\frac{1}{5},\ \ldots$

## Hint

Write each difference of consecutive reciprocals over a common denominator and inspect the denominator.

## Solution

Each term is a difference of consecutive reciprocals,

$$a_n = \frac{1}{n} - \frac{1}{n+1} = \frac{(n+1) - n}{n(n+1)} = \frac{1}{n(n+1)}.$$

As $n \to \infty$ the denominator $n(n+1)$ grows without bound, so

$$\lim_{n\to\infty} a_n = 0.$$

The sequence converges to $0$.