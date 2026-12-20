---
id: "calc2-ik22-cp-03b-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 25
question_label: "B7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode convergence test.

$$\sum_{n=2}^{\infty} (-1)^{n} \frac{1}{\ln n}$$

## Hint

Apply the alternating series test with $b_n = \frac{1}{\ln n}$, then compare $\sum \frac{1}{\ln n}$ with the harmonic series.

## Solution

Let $b_n = \frac{1}{\ln n}$ for $n \ge 2$.

- $b_n > 0$.
- $b_n$ is decreasing, because $\ln n$ is increasing.
- $\lim_{n\to\infty} \frac{1}{\ln n} = 0$.

By the alternating series test the series converges.

It does not converge absolutely: for $n \ge 3$, $\ln n \le n$ gives $\frac{1}{\ln n} \ge \frac{1}{n}$. Since $\sum \frac{1}{n}$ diverges, $\sum \frac{1}{\ln n}$ diverges by comparison.

Hence the series converges conditionally.
