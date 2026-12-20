---
id: "calc2-ik22-cp-03b-q22"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 22
question_label: "B4"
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
audit_notes:
  - "The printed sum starts at n=1, but the denominator sqrt((n+1)(n-1)) is zero at n=1. The series is understood from n=2, and the statement is kept verbatim."
---

## Problem

Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode convergence test.

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{1}{\sqrt{(n+1)(n-1)}}$$

## Hint

Use the alternating series test with $b_n = \frac{1}{\sqrt{n^2-1}}$, then check whether the series converges absolutely.

## Solution

The term is undefined at $n = 1$, so the series is understood starting from $n = 2$. For $n \ge 2$ let

$$b_n = \frac{1}{\sqrt{(n+1)(n-1)}} = \frac{1}{\sqrt{n^{2}-1}}.$$

The series is $\sum_{n=2}^{\infty} (-1)^{n} b_n$.

- $b_n > 0$ for $n \ge 2$.
- $b_n$ is decreasing: $\sqrt{n^2-1}$ increases with $n$, and the reciprocal of an increasing positive sequence decreases.
- $\lim_{n\to\infty} b_n = 0$.

By the alternating series test the series converges.

It does not converge absolutely: since $\sqrt{n^2-1} < n$,

$$b_n = \frac{1}{\sqrt{n^2-1}} > \frac{1}{n},$$

and $\sum \frac{1}{n}$ diverges. By the comparison test $\sum b_n$ diverges.

Hence the series converges conditionally.
