---
id: "calc2-npc-lp-05-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 16
question_label: "A16"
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

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{2n}{6n+n^{2}}$$

## Hint

Simplify $\frac{2n}{6n+n^2}$ to $\frac{2}{n+6}$ and apply the alternating series test. Compare the absolute series with the harmonic series.

## Solution

Since $\frac{2n}{6n+n^2} = \frac{2}{n+6}$, the series is

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{2}{n+6}.$$

Set $b_n = \frac{2}{n+6}$. Then $b_n > 0$, $b_n \to 0$, and $b_{n+1} < b_n$. By the alternating series test, the series converges.

For absolute convergence, compare with the harmonic series: for $n \ge 6$, $\frac{2}{n+6} \ge \frac{1}{n}$ because $2n \ge n+6$. Since $\sum \frac{1}{n}$ diverges, the absolute series diverges.

Therefore the series converges conditionally.
