---
id: "calc2-npc-lp-05-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=2}^{\infty} \frac{(-1)^{n}(x-3)^{n}}{n(\ln n)}$$

## Hint

The ratio test gives radius $1$ centered at $3$. At the endpoints, compare with the alternating series test on one side and the integral test on the other.

## Solution

Let $a_n = \frac{(-1)^n (x-3)^n}{n \ln n}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = |x-3| \cdot \frac{n \ln n}{(n+1)\ln(n+1)} \longrightarrow |x-3|.$$

By the ratio test the series converges absolutely when $|x-3| < 1$, that is $2 < x < 4$, and diverges when $|x-3| > 1$. The radius is $R = 1$.

Endpoints:

- $x = 4$: $\sum_{n=2}^{\infty} \frac{(-1)^n}{n \ln n}$. The sequence $b_n = \frac{1}{n \ln n}$ is positive, decreasing, and tends to $0$, so the alternating series test gives convergence.
- $x = 2$: $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ diverges by the integral test, since $\int_2^{\infty} \frac{dx}{x \ln x} = \lim_{R \to \infty} \ln \ln R - \ln \ln 2 = \infty$.

The convergence set is $(2, 4]$.
