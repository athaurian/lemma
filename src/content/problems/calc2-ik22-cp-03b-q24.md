---
id: "calc2-ik22-cp-03b-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 24
question_label: "B6"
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

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{e^{\frac{1}{n}}}{n^{3}}$$

## Hint

The factor $e^{1/n}$ stays bounded. Test absolute convergence by comparison with a $p$-series.

## Solution

Consider absolute values:

$$\left|(-1)^{n} \frac{e^{1/n}}{n^{3}}\right| = \frac{e^{1/n}}{n^{3}}.$$

For $n \ge 1$ we have $\frac{1}{n} \le 1$, hence $e^{1/n} \le e$. Therefore

$$\frac{e^{1/n}}{n^{3}} \le \frac{e}{n^{3}}.$$

Since $\sum \frac{1}{n^{3}}$ converges ($p = 3 > 1$), the comparison test shows that $\sum \frac{e^{1/n}}{n^{3}}$ converges. The given series converges absolutely, hence converges.
