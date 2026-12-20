---
id: "calc2-ik22-cp-03b-q16"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 16
question_label: "A16"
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

$$\sum_{n=1}^{\infty} \frac{n \ln n}{(n+1)^{3}}$$

## Hint

Bound the denominator from below by $n^3$ and reuse the fact that $\ln n$ grows slower than $\sqrt{n}$.

## Solution

Let $a_n = \frac{n\ln n}{(n+1)^3}$. Since $(n+1)^3 \ge n^3$,

$$a_n \le \frac{n \ln n}{n^{3}} = \frac{\ln n}{n^{2}}.$$

For $n \ge 1$, $\ln n \le \sqrt{n}$, so

$$a_n \le \frac{\sqrt{n}}{n^{2}} = \frac{1}{n^{3/2}}.$$

Since $\sum \frac{1}{n^{3/2}}$ converges ($p = \frac{3}{2} > 1$), the direct comparison test shows that the given series converges.
