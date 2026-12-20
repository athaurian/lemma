---
id: "calc2-ik22-cp-03a-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q04.py"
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

4. $-\frac{1}{3},\ \frac{4}{9},\ -\frac{9}{27},\ \frac{16}{81},\ \ldots$

## Hint

Track the sign, the numerator, and the denominator separately. The numerators are perfect squares and the denominators are powers of 3.

## Solution

The first four terms are

$$a_1 = -\frac{1}{3},\qquad a_2 = \frac{4}{9},\qquad a_3 = -\frac{9}{27},\qquad a_4 = \frac{16}{81}.$$

The signs alternate, the numerators are $1^2, 2^2, 3^2, 4^2$, and the denominators are $3^1, 3^2, 3^3, 3^4$. Hence

$$a_n = (-1)^n \frac{n^2}{3^n}.$$

Because the exponential $3^n$ grows much faster than $n^2$,

$$\lim_{n\to\infty} \frac{n^2}{3^n} = 0,$$

so $|a_n| \to 0$ and therefore $a_n \to 0$. The sequence converges to $0$.