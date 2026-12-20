---
id: "calc2-npc-lp-05-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 14
question_label: "A14"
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

$$\sum_{n=2}^{\infty} (-1)^{n} \frac{\sqrt{n}}{n+1}$$

## Hint

Use the alternating series test for $b_n = \frac{\sqrt{n}}{n+1}$. For the absolute series, bound $b_n$ below by $\frac{1}{2\sqrt{n}}$.

## Solution

Set $b_n = \frac{\sqrt{n}}{n+1}$. Then $b_n > 0$ and $b_n \to 0$. To see that $b_n$ is decreasing, compare $b_{n+1}$ and $b_n$:

$$b_{n+1} \le b_n \iff \frac{\sqrt{n+1}}{n+2} \le \frac{\sqrt{n}}{n+1} \iff (n+1)^3 \le n(n+2)^2.$$

Expanding, $(n+1)^3 = n^3+3n^2+3n+1$ and $n(n+2)^2 = n^3+4n^2+4n$, so the inequality becomes $0 \le n^2+n-1$, which is true for all $n \ge 1$. By the alternating series test, the series converges.

For absolute convergence, for $n \ge 1$,

$$\frac{\sqrt{n}}{n+1} \ge \frac{\sqrt{n}}{2n} = \frac{1}{2\sqrt{n}},$$

and $\sum \frac{1}{\sqrt{n}}$ diverges. Hence the series of absolute values diverges.

Therefore the series converges conditionally.
