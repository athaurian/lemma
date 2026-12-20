---
id: "calc2-ik22-cp-03a-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q06.py"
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

6. $\cos(\pi),\ \frac{\cos(2\pi)}{2},\ \frac{\cos(3\pi)}{3},\ \frac{\cos(4\pi)}{4},\ \ldots$

## Hint

Evaluate $\cos(n\pi)$ for integer $n$ and simplify each term.

## Solution

Since $\cos(n\pi) = (-1)^n$ for every integer $n$, the $n$-th term is

$$a_n = \frac{\cos(n\pi)}{n} = \frac{(-1)^n}{n}.$$

The magnitude satisfies $|a_n| = \frac{1}{n} \to 0$, so by the squeeze theorem $a_n \to 0$. The sequence converges to $0$.