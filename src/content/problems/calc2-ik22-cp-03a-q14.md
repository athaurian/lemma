---
id: "calc2-ik22-cp-03a-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q14.py"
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

14. $a_n = \left(1+\frac{2}{n}\right)^n$

## Hint

Reduce it to the limit that defines $e$ by substituting $m = \frac{n}{2}$.

## Solution

Write

$$a_n = \left(1+\frac{2}{n}\right)^n = \left[\left(1+\frac{1}{n/2}\right)^{n/2}\right]^2.$$

With $m = \frac{n}{2} \to \infty$ and the standard limit $\left(1+\frac{1}{m}\right)^m \to e$,

$$\lim_{n\to\infty} a_n = e^2.$$

The sequence converges to $e^2$.