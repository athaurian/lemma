---
id: "calc2-npc-lp-05-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n} n(x+3)^{n}}{4^{n}}$$

## Hint

The ratio test gives radius $4$ centered at $-3$. At both endpoints the terms fail to tend to zero.

## Solution

Let $a_n = \frac{(-1)^n n (x+3)^n}{4^n}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = \frac{|x+3|}{4} \cdot \frac{n+1}{n} \longrightarrow \frac{|x+3|}{4}.$$

The series converges absolutely when $|x+3| < 4$, that is $-7 < x < 1$, and diverges when $|x+3| > 4$. The radius is $R = 4$.

Endpoints:

- $x = 1$: the terms are $(-1)^n n$, whose absolute value tends to $\infty$, so the series diverges.
- $x = -7$: the terms are $n$, so the series diverges.

The convergence set is $(-7, 1)$.
