---
id: "calc2-ik22-cp-03a-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q09.py"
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

9. $\sin(1),\ 2\sin\left(\frac{1}{2}\right),\ 3\sin\left(\frac{1}{3}\right),\ 4\sin\left(\frac{1}{4}\right),\ \ldots$

## Hint

Rewrite $n\sin\left(\frac{1}{n}\right)$ as a quotient and use the standard limit $\frac{\sin t}{t} \to 1$ as $t \to 0$.

## Solution

The $n$-th term is

$$a_n = n\sin\left(\frac{1}{n}\right) = \frac{\sin\left(\frac{1}{n}\right)}{\frac{1}{n}}.$$

With $t = \frac{1}{n} \to 0$,

$$\lim_{n\to\infty} a_n = \lim_{t\to 0} \frac{\sin t}{t} = 1.$$

The sequence converges to $1$.