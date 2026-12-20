---
id: "calc2-ik22-cp-03b-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 28
question_label: "B10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q28.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah convergence set dari power series berikut.

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{(x-2)^{n}}{n}$$

## Hint

Find the radius of convergence first, then test each endpoint separately as an ordinary series.

## Solution

Let $u_n = (-1)^n \frac{(x-2)^n}{n}$. Then

$$\left|\frac{u_{n+1}}{u_n}\right| = |x-2|\cdot\frac{n}{n+1} \longrightarrow |x-2|.$$

By the ratio test the series converges absolutely when $|x-2| < 1$ and diverges when $|x-2| > 1$, so the radius of convergence is $R = 1$.

Endpoints:

- $x = 3$: the series is $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$, the alternating harmonic series. It converges by the alternating series test (and its sum is $-\ln 2$).
- $x = 1$: the series is $\sum_{n=1}^{\infty} \frac{(-1)^n(-1)^n}{n} = \sum_{n=1}^{\infty} \frac{1}{n}$, the harmonic series, which diverges.

Hence the convergence set is

$$(1, 3].$$
