---
id: "calc2-npc-lp-05-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 39
question_label: "B19"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = (1+x)e^{-x}$$

## Hint

Multiply the series of $e^{-x}$ by $1+x$, or add the series of $e^{-x}$ and $xe^{-x}$.

## Solution

$$e^{-x} = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{n}}{n!}, \qquad x e^{-x} = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{n+1}}{n!}.$$

Adding, the coefficient of $x^{n}$ ($n \ge 1$) is $\frac{(-1)^{n}}{n!} + \frac{(-1)^{n-1}}{(n-1)!}$:

$$f(x) = 1 + \sum_{n=1}^{\infty} (-1)^{n} \left( \frac{1}{n!} - \frac{1}{(n-1)!} \right) x^{n} = 1 - \frac{x^{2}}{2} + \frac{x^{3}}{3} - \frac{x^{4}}{8} + \frac{x^{5}}{30} - \cdots$$
