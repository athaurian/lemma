---
id: "calc2-ik22-cp-03b-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 9
question_label: "A9"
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

$$\frac{\ln 2}{2^{2}} + \frac{\ln 3}{3^{2}} + \frac{\ln 4}{4^{2}} + \frac{\ln 5}{5^{2}} + \cdots$$

## Hint

The $n$-th term is $\frac{\ln n}{n^2}$. Since $\ln n$ grows slower than any positive power of $n$, compare with $\frac{1}{n^{3/2}}$.

## Solution

The $n$-th term is

$$a_n = \frac{\ln n}{n^2}.$$

For every $n \ge 1$ we have $\ln n \le \sqrt{n}$. Indeed, the function $g(x) = \frac{\ln x}{\sqrt{x}}$ has its maximum $\frac{2}{e} < 1$ at $x = e^2$. Hence

$$a_n = \frac{\ln n}{n^2} \le \frac{\sqrt{n}}{n^{2}} = \frac{1}{n^{3/2}}.$$

Since $\sum \frac{1}{n^{3/2}}$ converges ($p = \frac{3}{2} > 1$), the direct comparison test shows that the given series converges.

(Alternatively, the integral test applies: $\int_2^{\infty} \frac{\ln x}{x^2}\,dx = \frac{\ln 2 + 1}{2}$ is finite, since $\frac{\ln x}{x^2}$ is positive, continuous and decreasing for $x \ge 2$.)
