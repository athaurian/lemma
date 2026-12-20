---
id: "calc2-ik22-cp-03b-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 38
question_label: "B20"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q38.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \ln(5-x)$$

## Hint

Write $\ln(5-x) = \ln 5 + \ln\left(1-\frac{x}{5}\right)$ and use the series of $\ln(1-t)$.

## Solution

Write

$$\ln(5-x) = \ln\left(5\left(1-\frac{x}{5}\right)\right) = \ln 5 + \ln\left(1-\frac{x}{5}\right).$$

For $|t| < 1$, $\ln(1-t) = -\sum_{n=1}^{\infty} \frac{t^{n}}{n}$. With $t = \frac{x}{5}$,

$$f(x) = \ln 5 - \sum_{n=1}^{\infty} \frac{x^{n}}{n\,5^{n}},$$

valid for $|x| < 5$. The first terms are $\ln 5 - \frac{x}{5} - \frac{x^{2}}{50} - \frac{x^{3}}{375} - \cdots$.
