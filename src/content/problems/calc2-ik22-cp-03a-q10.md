---
id: "calc2-ik22-cp-03a-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q10.py"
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

10. $a_n = \frac{3n^2+2}{2n-1}$

## Hint

Compare the degrees of the numerator and the denominator.

## Solution

Divide numerator and denominator by $n$:

$$a_n = \frac{3n^2+2}{2n-1} = \frac{3n + \frac{2}{n}}{2 - \frac{1}{n}}.$$

As $n \to \infty$ the numerator grows without bound while the denominator tends to $2$. Hence

$$\lim_{n\to\infty} a_n = \infty,$$

and the sequence diverges.