---
id: "calc2-ik22-cp-03a-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q01.py"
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

1. $-3,\ 2,\ -\frac{4}{3},\ \frac{8}{9},\ -\frac{16}{27},\ \ldots$

## Hint

Compare consecutive terms by taking their ratio. A constant ratio means the sequence is geometric, and then convergence depends only on the size of the ratio.

## Solution

The ratio of consecutive terms is the same for every pair:

$$\frac{2}{-3} = \frac{-4/3}{2} = \frac{8/9}{-4/3} = -\frac{2}{3}.$$

So the sequence is geometric with first term $a_1 = -3$ and common ratio $r = -\frac{2}{3}$, and its explicit formula is

$$a_n = -3\left(-\frac{2}{3}\right)^{n-1}.$$

Because $|r| = \frac{2}{3} < 1$, the sequence converges, with

$$\lim_{n \to \infty} a_n = 0.$$
