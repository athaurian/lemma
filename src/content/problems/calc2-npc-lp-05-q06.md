---
id: "calc2-npc-lp-05-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} \frac{(3x-2)^{n}}{n3^{n}}$$

## Hint

Write the series as $\sum \frac{u^n}{n}$ with $u = \frac{3x-2}{3}$. It has radius $1$ in $u$, so solve $|3x-2| < 3$.

## Solution

Let $a_n = \frac{(3x-2)^n}{n 3^n}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = \frac{|3x-2|}{3} \cdot \frac{n}{n+1} \longrightarrow \frac{|3x-2|}{3}.$$

The series converges absolutely when $\frac{|3x-2|}{3} < 1$, that is $|3x-2| < 3$, or $-\tfrac13 < x < \tfrac53$. The radius is $R = 1$.

Endpoints:

- $x = \tfrac53$: $3x-2 = 3$, so the series is $\sum_{n=1}^{\infty} \frac{1}{n}$, which diverges.
- $x = -\tfrac13$: $3x-2 = -3$, so the series is $\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n}$, which converges.

The convergence set is $\left[-\tfrac13, \tfrac53\right)$.
