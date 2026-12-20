---
id: "calc2-ik22-cp-03b-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 36
question_label: "B18"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q36.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \frac{x^{2}}{2+3x^{3}}$$

## Hint

Factor out $2$ and expand $\frac{1}{1+\frac{3x^3}{2}}$ as a geometric series.

## Solution

Write

$$f(x) = \frac{x^{2}}{2}\cdot\frac{1}{1+\frac{3x^{3}}{2}} = \frac{x^{2}}{2}\cdot\frac{1}{1-\left(-\frac{3x^{3}}{2}\right)}.$$

For $\left|\frac{3x^{3}}{2}\right| < 1$, the geometric series gives

$$\frac{1}{1-\left(-\frac{3x^{3}}{2}\right)} = \sum_{n=0}^{\infty} (-1)^{n} \frac{3^{n} x^{3n}}{2^{n}}.$$

Multiplying by $\frac{x^{2}}{2}$,

$$f(x) = \sum_{n=0}^{\infty} (-1)^{n} \frac{3^{n}}{2^{n+1}} x^{3n+2},$$

valid for $|x| < \sqrt[3]{\frac{2}{3}}$.
