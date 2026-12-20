---
id: "calc2-npc-lp-05-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 11
question_label: "A11"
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

$$\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{2}+5}$$

## Hint

Apply the alternating series test to $b_n = \frac{1}{n^2+5}$, then check absolute convergence by comparison with $\sum \frac{1}{n^2}$. Does the absolute series converge?

## Solution

Set $b_n = \frac{1}{n^2+5}$. Then $b_n > 0$ for all $n$, $\lim_{n\to\infty} b_n = 0$, and $b_{n+1} < b_n$ because $n^2+5$ is strictly increasing. By the alternating series test, the series converges.

The convergence is absolute: for every $n \ge 1$,

$$\frac{1}{n^{2}+5} \le \frac{1}{n^{2}},$$

and $\sum_{n=1}^{\infty} \frac{1}{n^{2}}$ is a convergent $p$-series with $p = 2 > 1$. By the comparison test, $\sum \frac{1}{n^2+5}$ converges.

Therefore the series converges absolutely.
