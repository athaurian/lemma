---
id: "calc2-ik22-cp-03b-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=1}^{\infty} \frac{n!}{e^{n^{2}}}$$

## Hint

The factorial grows, but the double exponential in the denominator grows much faster. Use the ratio test.

## Solution

With $a_n = \frac{n!}{e^{n^2}}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{e^{(n+1)^2}}\cdot\frac{e^{n^2}}{n!} = \frac{n+1}{e^{2n+1}}.$$

The exponential denominator dominates the linear numerator: $\frac{n+1}{e^{2n+1}} \to 0 < 1$. By the ratio test the series converges.
