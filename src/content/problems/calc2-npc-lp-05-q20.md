---
id: "calc2-npc-lp-05-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 20
question_label: "A20"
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

$$\sum_{n=1}^{\infty} (-1)^{1-n} \frac{n}{2n^{2}+n^{3}}$$

## Hint

Simplify $\frac{n}{2n^2+n^3} = \frac{1}{n(n+2)}$ and test the absolute series by comparison with $\sum \frac{1}{n^2}$.

## Solution

Since $2n^2+n^3 = n^2(n+2)$,

$$\frac{n}{2n^{2}+n^{3}} = \frac{1}{n(n+2)}.$$

For $n \ge 1$, $\frac{1}{n(n+2)} \le \frac{1}{n^2}$, and $\sum \frac{1}{n^2}$ converges. By the comparison test the series of absolute values converges, that is,

$$\sum_{n=1}^{\infty} \left| (-1)^{1-n} \frac{1}{n(n+2)} \right| = \sum_{n=1}^{\infty} \frac{1}{n(n+2)}$$

converges. A series that converges absolutely converges.

Therefore the series converges, and it converges absolutely.
