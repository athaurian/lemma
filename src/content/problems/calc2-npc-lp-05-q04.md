---
id: "calc2-npc-lp-05-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{(x-3)^{2n}}{n \cdot 4^{n}}$$

## Hint

This is a power series in $(x-3)^2$. Apply the ratio test with $t = \frac{(x-3)^2}{4}$, then check the endpoints where $|x-3| = 2$.

## Solution

Let $a_n = \frac{(-1)^n (x-3)^{2n}}{n \, 4^n}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = \frac{(x-3)^{2}}{4} \cdot \frac{n}{n+1} \longrightarrow \frac{(x-3)^{2}}{4}.$$

The series converges absolutely when $\frac{(x-3)^2}{4} < 1$, that is $|x-3| < 2$, or $1 < x < 5$. It diverges when $|x-3| > 2$. The radius is $R = 2$.

At the endpoints $|x-3| = 2$ the series becomes

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{2^{2n}}{n \cdot 4^{n}} = \sum_{n=1}^{\infty} \frac{(-1)^{n}}{n},$$

which converges (alternating harmonic series) at both $x = 1$ and $x = 5$.

The convergence set is $[1, 5]$.
