---
id: "calc2-npc-lp-05-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} \frac{(x-2)^{n}}{n^{2} \cdot 3^{n}}$$

## Hint

The ratio test gives radius $3$ centered at $2$. Both endpoints reduce to convergent $p$-series.

## Solution

Let $a_n = \frac{(x-2)^n}{n^2 3^n}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = \frac{|x-2|}{3} \cdot \frac{n^{2}}{(n+1)^{2}} \longrightarrow \frac{|x-2|}{3}.$$

The series converges absolutely when $|x-2| < 3$, that is $-1 < x < 5$, and diverges when $|x-2| > 3$. The radius is $R = 3$.

Endpoints:

- $x = 5$: $\sum_{n=1}^{\infty} \frac{1}{n^{2}}$, convergent $p$-series with $p = 2$.
- $x = -1$: $\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{2}}$, absolutely convergent.

The convergence set is $[-1, 5]$.
