---
id: "calc2-ik22-cp-03b-q35"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 35
question_label: "B17"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q35.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \frac{x^{3}}{1-4x^{2}}$$

## Hint

The denominator is $1 - r$ with $r = 4x^{2}$, so expand a geometric series.

## Solution

Write

$$f(x) = x^{3}\cdot\frac{1}{1-4x^{2}}.$$

For $|4x^{2}| < 1$, that is $|x| < \frac{1}{2}$, the geometric series gives

$$\frac{1}{1-4x^{2}} = \sum_{n=0}^{\infty} \left(4x^{2}\right)^{n} = \sum_{n=0}^{\infty} 4^{n} x^{2n}.$$

Multiplying by $x^{3}$,

$$f(x) = \sum_{n=0}^{\infty} 4^{n} x^{2n+3},$$

valid for $|x| < \frac{1}{2}$.
