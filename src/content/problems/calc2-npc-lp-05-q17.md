---
id: "calc2-npc-lp-05-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 17
question_label: "A17"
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

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{2}{n(2+\sqrt{n})}$$

## Hint

Test $b_n = \frac{2}{n(2+\sqrt{n})}$ with the alternating series test, and bound it above by a constant times $n^{-3/2}$ for absolute convergence.

## Solution

Set $b_n = \frac{2}{n(2+\sqrt{n})}$. Then $b_n > 0$, $b_n \to 0$, and $b_n$ is decreasing because $n(2+\sqrt n)$ is strictly increasing. By the alternating series test, the series converges.

For absolute convergence, $2+\sqrt n \ge \sqrt n$, so

$$b_n \le \frac{2}{n\sqrt{n}} = 2n^{-3/2}.$$

The series $\sum n^{-3/2}$ converges ($p$-series with $p = \tfrac32 > 1$), so by comparison the absolute series converges.

Therefore the series converges absolutely.
