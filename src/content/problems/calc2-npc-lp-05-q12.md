---
id: "calc2-npc-lp-05-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 12
question_label: "A12"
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

$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{2n+1}}$$

## Hint

The alternating series test gives convergence for $b_n = \frac{1}{\sqrt{2n+1}}$. For the absolute series, compare with the divergent $p$-series $\sum \frac{1}{\sqrt{n}}$.

## Solution

Set $b_n = \frac{1}{\sqrt{2n+1}}$. Then $b_n > 0$, $b_n \to 0$, and $b_{n+1} < b_n$ since $2n+3 > 2n+1$. By the alternating series test, the series converges.

For absolute convergence, for $n \ge 1$,

$$\frac{1}{\sqrt{2n+1}} \ge \frac{1}{\sqrt{3n}} = \frac{1}{\sqrt{3}} \cdot \frac{1}{\sqrt{n}},$$

because $2n+1 \le 3n$. The series $\sum \frac{1}{\sqrt{n}}$ diverges ($p$-series with $p = \tfrac12 \le 1$), so by comparison $\sum \frac{1}{\sqrt{2n+1}}$ diverges.

Therefore the series converges conditionally.
