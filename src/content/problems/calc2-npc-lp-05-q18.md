---
id: "calc2-npc-lp-05-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini.

$$\sum_{n=0}^{\infty} \frac{(-1)^{n-10} n^{2}}{n^{3}+n^{2}+4}$$

## Hint

Use $(-1)^{n-10} = (-1)^n$, check that $b_n = \frac{n^2}{n^3+n^2+4}$ decreases to zero for $n \ge 2$, then compare the absolute series with $\sum \frac{1}{n}$.

## Solution

Since $(-1)^{n-10} = (-1)^n (-1)^{-10} = (-1)^n$, the series is

$$\sum_{n=0}^{\infty} (-1)^{n} \frac{n^{2}}{n^{3}+n^{2}+4}.$$

Set $b_n = \frac{n^{2}}{n^{3}+n^{2}+4}$. Then $b_n > 0$ for $n \ge 1$, $b_n \to 0$ (the degree of the numerator is below the degree of the denominator), and $b_n$ is decreasing for $n \ge 2$. For the last point, $b_{n+1} \le b_n$ is equivalent to

$$(n+1)^2 (n^3+n^2+4) \le n^2 ((n+1)^3+(n+1)^2+4),$$

which reduces to $n^4+2n^3+n^2-8n-4 \ge 0$. At $n = 2$ the left side equals $16$, and it grows for $n \ge 2$, so the inequality is true there. By the alternating series test, the series converges.

For absolute convergence, use limit comparison with the harmonic series: $\frac{b_n}{1/n} = \frac{n^3}{n^3+n^2+4} \to 1 > 0$. Since $\sum \frac{1}{n}$ diverges, $\sum b_n$ diverges.

Therefore the series converges conditionally.
