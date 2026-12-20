---
id: "calc2-ik22-cp-03a-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q19.py"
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

19. $\left\{\frac{(2n-1)!}{(2n+1)!}\right\}$

## Hint

Expand $(2n+1)!$ as $(2n+1)(2n)(2n-1)!$ and cancel.

## Solution

Since $(2n+1)! = (2n+1)(2n)(2n-1)!$,

$$a_n = \frac{(2n-1)!}{(2n+1)!} = \frac{1}{(2n)(2n+1)}.$$

The denominator grows without bound, so

$$\lim_{n\to\infty} a_n = 0.$$

The sequence converges to $0$.