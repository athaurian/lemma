---
id: "calc2-ik22-cp-03b-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 29
question_label: "B11"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q29.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah convergence set dari power series berikut.

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{(x+1)^{n}}{n^{2}}$$

## Hint

Find the radius with the ratio test, then note that the endpoints give $p$-series.

## Solution

Let $u_n = (-1)^{n+1}\frac{(x+1)^n}{n^2}$. Then

$$\left|\frac{u_{n+1}}{u_n}\right| = |x+1|\cdot\frac{n^{2}}{(n+1)^{2}} \longrightarrow |x+1|.$$

By the ratio test the series converges absolutely for $|x+1| < 1$ and diverges for $|x+1| > 1$, so $R = 1$.

Endpoints:

- $x = 0$: the series is $\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{2}}$, which converges absolutely ($p = 2$).
- $x = -2$: the series is $\sum_{n=1}^{\infty} (-1)^{n+1}\frac{(-1)^n}{n^2} = \sum_{n=1}^{\infty} \frac{-1}{n^{2}}$, which converges absolutely.

Hence the convergence set is

$$[-2, 0].$$
