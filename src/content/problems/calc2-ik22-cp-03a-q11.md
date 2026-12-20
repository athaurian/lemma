---
id: "calc2-ik22-cp-03a-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q11.py"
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

11. $a_n = \frac{n^3+3n^2+3n}{(n+1)^3}$

## Hint

Expand $(n+1)^3$ and compare it with the numerator.

## Solution

Since

$$(n+1)^3 = n^3 + 3n^2 + 3n + 1,$$

the numerator is $(n+1)^3 - 1$, so

$$a_n = \frac{(n+1)^3 - 1}{(n+1)^3} = 1 - \frac{1}{(n+1)^3}.$$

Therefore

$$\lim_{n\to\infty} a_n = 1 - 0 = 1,$$

and the sequence converges to $1$.