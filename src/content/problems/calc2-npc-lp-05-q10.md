---
id: "calc2-npc-lp-05-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$-(x+1) + \frac{(x+1)^{2}}{3} - \frac{(x+1)^{3}}{6} + \frac{(x+1)^{4}}{10} + \cdots$$

## Hint

Find the pattern in the denominators. They are the triangular numbers $1, 3, 6, 10, \ldots = \frac{n(n+1)}{2}$, so the coefficient of $(x+1)^n$ has size $\frac{2}{n(n+1)}$. Then apply the ratio test and check the endpoints.

## Solution

The denominators are triangular numbers, $T_n = \frac{n(n+1)}{2}$, and the signs alternate starting with a minus for $n = 1$. Hence the series is

$$\sum_{n=1}^{\infty} \frac{(-1)^{n} (x+1)^{n}}{T_n} = \sum_{n=1}^{\infty} \frac{(-1)^{n} 2 (x+1)^{n}}{n(n+1)}.$$

Let $a_n = \frac{(-1)^n 2 (x+1)^n}{n(n+1)}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = |x+1| \cdot \frac{n}{n+2} \longrightarrow |x+1|.$$

The series converges absolutely when $|x+1| < 1$, that is $-2 < x < 0$, and diverges when $|x+1| > 1$. The radius is $R = 1$.

Endpoints:

- $x = 0$: $2 \sum_{n=1}^{\infty} \frac{(-1)^{n}}{n(n+1)}$, absolutely convergent since $\frac{1}{n(n+1)} \le \frac{1}{n^{2}}$.
- $x = -2$: $2 \sum_{n=1}^{\infty} \frac{1}{n(n+1)}$, convergent by comparison with $\sum \frac{1}{n^{2}}$.

The convergence set is $[-2, 0]$.
