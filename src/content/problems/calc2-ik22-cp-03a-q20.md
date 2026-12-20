---
id: "calc2-ik22-cp-03a-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q20.py"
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

20. $a_n = n\sin\left(\frac{1}{n}\right)$

## Hint

Write it as $\frac{\sin(1/n)}{1/n}$ and use $\frac{\sin t}{t} \to 1$.

## Solution

$$a_n = n\sin\left(\frac{1}{n}\right) = \frac{\sin\left(\frac{1}{n}\right)}{\frac{1}{n}}.$$

With $t = \frac{1}{n} \to 0$,

$$\lim_{n\to\infty} a_n = \lim_{t\to 0}\frac{\sin t}{t} = 1.$$

The sequence converges to $1$.