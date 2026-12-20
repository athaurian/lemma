---
id: "calc2-ik22-cp-03b-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 19
question_label: "B1"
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

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{\ln n}{n^{n}}$$

## Hint

The $n^n$ in the denominator is so large that the series converges absolutely. Bound $\ln n$ by $n$.

## Solution

Consider absolute values. Since $\ln n \le n$ for $n \ge 1$,

$$\left|(-1)^{n+1}\frac{\ln n}{n^{n}}\right| = \frac{\ln n}{n^{n}} \le \frac{n}{n^{n}} = \frac{1}{n^{n-1}}.$$

For $n \ge 3$, $\frac{1}{n^{n-1}} \le \frac{1}{n^{2}}$, and $\sum \frac{1}{n^2}$ converges. By the direct comparison test the series of absolute values converges, so the given series converges absolutely, hence converges.

(The alternating series test also applies: $\frac{\ln n}{n^n}$ is positive, eventually decreasing, and has limit $0$.)
