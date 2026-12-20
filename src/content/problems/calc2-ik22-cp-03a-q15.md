---
id: "calc2-ik22-cp-03a-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q15.py"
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

15. $a_n = \ln(2n^2+1) - \ln(n^2+1)$

## Hint

Combine the two logarithms into one and divide numerator and denominator by $n^2$.

## Solution

Using $\ln a - \ln b = \ln\frac{a}{b}$,

$$a_n = \ln\frac{2n^2+1}{n^2+1} = \ln\frac{2+\frac{1}{n^2}}{1+\frac{1}{n^2}}.$$

The argument tends to $2$, and $\ln$ is continuous, so

$$\lim_{n\to\infty} a_n = \ln 2.$$

The sequence converges to $\ln 2$.