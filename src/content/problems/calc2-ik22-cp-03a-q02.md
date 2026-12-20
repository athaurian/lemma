---
id: "calc2-ik22-cp-03a-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q02.py"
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

2. $2,\ 1,\ \frac{2^3}{3^2},\ \frac{2^4}{4^2},\ \frac{2^5}{5^2},\ \ldots$

## Hint

Look for the pattern in the numerator and in the denominator separately, then compare the growth of an exponential with the growth of a power.

## Solution

The terms follow the pattern $a_n = \frac{2^n}{n^2}$:

$$a_1 = \frac{2}{1} = 2,\qquad a_2 = \frac{4}{4} = 1,\qquad a_3 = \frac{8}{9},\qquad a_4 = \frac{16}{16} = 1,\qquad a_5 = \frac{32}{25}.$$

The sequence diverges. The ratio of consecutive terms is

$$\frac{a_{n+1}}{a_n} = \frac{2^{n+1}}{(n+1)^2}\cdot\frac{n^2}{2^n} = 2\left(\frac{n}{n+1}\right)^2 \longrightarrow 2 > 1,$$

so the terms grow without bound. Equivalently, the exponential $2^n$ eventually dominates the quadratic $n^2$, hence

$$\lim_{n\to\infty} a_n = \infty.$$