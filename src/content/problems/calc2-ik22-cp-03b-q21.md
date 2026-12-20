---
id: "calc2-ik22-cp-03b-q21"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 21
question_label: "B3"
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

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{n^{5}}{n!}$$

## Hint

The factorial eventually crushes any fixed power. Test absolute convergence with the ratio test.

## Solution

Consider the series of absolute values and apply the ratio test to $b_n = \frac{n^5}{n!}$:

$$\frac{b_{n+1}}{b_n} = \frac{(n+1)^5}{(n+1)!}\cdot\frac{n!}{n^5} = \left(\frac{n+1}{n}\right)^{5}\cdot\frac{1}{n+1}.$$

Since $\left(\frac{n+1}{n}\right)^{5} \to 1$ and $\frac{1}{n+1} \to 0$, the ratio converges to $0 < 1$. Hence $\sum \frac{n^5}{n!}$ converges, meaning the given series converges absolutely, hence converges.
