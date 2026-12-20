---
id: "calc2-ik22-cp-03a-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q18.py"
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

18. $a_n = \frac{n^2}{\sqrt{n^3+4n}}$

## Hint

Factor $n^3$ out of the square root.

## Solution

Factor $n^3$ inside the root:

$$a_n = \frac{n^2}{\sqrt{n^3+4n}} = \frac{n^2}{n^{3/2}\sqrt{1+\frac{4}{n^2}}} = \frac{\sqrt{n}}{\sqrt{1+\frac{4}{n^2}}}.$$

The numerator grows without bound and the denominator tends to $1$, so

$$\lim_{n\to\infty} a_n = \infty,$$

and the sequence diverges.