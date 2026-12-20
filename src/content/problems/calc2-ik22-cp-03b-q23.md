---
id: "calc2-ik22-cp-03b-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 23
question_label: "B5"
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

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{3}{2n+1}$$

## Hint

This is a constant multiple of an alternating odd-harmonic series. Apply the alternating series test and then check absolute convergence.

## Solution

Let $b_n = \frac{3}{2n+1}$.

- $b_n > 0$.
- $b_n$ is decreasing, since $2n+1$ is increasing.
- $\lim_{n\to\infty} b_n = 0$.

By the alternating series test, $\sum_{n=1}^{\infty} (-1)^{n+1}\frac{3}{2n+1}$ converges.

For absolute convergence, note that $\frac{3}{2n+1} \ge \frac{3}{3n} = \frac{1}{n}$ for $n \ge 1$. Since $\sum \frac{1}{n}$ diverges, $\sum \frac{3}{2n+1}$ diverges by comparison.

Hence the series converges conditionally.
