---
id: "calc2-ik22-cp-03b-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 20
question_label: "B2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode convergence test.

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{1}{n^{2}+2n+1}$$

## Hint

Factor $n^2+2n+1 = (n+1)^2$ and test absolute convergence.

## Solution

Since $n^{2}+2n+1 = (n+1)^{2}$, the series is

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{1}{(n+1)^{2}}.$$

The series of absolute values is $\sum_{n=1}^{\infty} \frac{1}{(n+1)^{2}}$, a $p$-series with $p = 2 > 1$ (after reindexing, $\sum_{k=2}^{\infty} \frac{1}{k^{2}}$), so it converges. Therefore the given series converges absolutely, hence converges.

(The alternating series test also applies: $\frac{1}{(n+1)^2}$ decreases to $0$.)
