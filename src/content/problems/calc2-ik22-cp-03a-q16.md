---
id: "calc2-ik22-cp-03a-q16"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q16.py"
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

16. $a_n = 1 - (0.2)^n$

## Hint

A geometric sequence with ratio between $0$ and $1$ tends to $0$.

## Solution

Since $0 < 0.2 < 1$, the power $(0.2)^n$ tends to $0$. Hence

$$\lim_{n\to\infty} a_n = \lim_{n\to\infty}\left(1-(0.2)^n\right) = 1.$$

The sequence converges to $1$.