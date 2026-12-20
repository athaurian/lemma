---
id: "calc2-npc-lp-05-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan interval konvergensi (convergence set) dari deret pangkat berikut.

$$\sum_{n=1}^{\infty} \frac{n^{2}}{2^{n}} x^{n}$$

## Hint

The ratio test gives radius $2$. At both endpoints the terms do not tend to zero.

## Solution

Let $a_n = \frac{n^2 x^n}{2^n}$. Then

$$\left| \frac{a_{n+1}}{a_n} \right| = \frac{|x|}{2} \cdot \frac{(n+1)^{2}}{n^{2}} \longrightarrow \frac{|x|}{2}.$$

The series converges absolutely when $|x| < 2$ and diverges when $|x| > 2$. The radius is $R = 2$.

Endpoints:

- $x = 2$: the terms are $n^{2}$, so the series diverges.
- $x = -2$: the terms are $(-1)^n n^{2}$, so the series diverges.

The convergence set is $(-2, 2)$.
