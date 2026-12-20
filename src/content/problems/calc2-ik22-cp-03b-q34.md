---
id: "calc2-ik22-cp-03b-q34"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 34
question_label: "B16"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q34.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \frac{x}{3+x^{4}}$$

## Hint

Factor out $3$ and use the geometric series with ratio $-\frac{x^4}{3}$.

## Solution

Write

$$f(x) = \frac{x}{3+x^{4}} = \frac{x}{3}\cdot\frac{1}{1+\frac{x^{4}}{3}} = \frac{x}{3}\cdot\frac{1}{1-\left(-\frac{x^{4}}{3}\right)}.$$

For $\left|\frac{x^{4}}{3}\right| < 1$, the geometric series gives

$$\frac{1}{1-\left(-\frac{x^{4}}{3}\right)} = \sum_{n=0}^{\infty} (-1)^{n} \frac{x^{4n}}{3^{n}}.$$

Multiplying by $\frac{x}{3}$,

$$f(x) = \sum_{n=0}^{\infty} (-1)^{n} \frac{x^{4n+1}}{3^{n+1}},$$

valid for $|x| < \sqrt[4]{3}$.
