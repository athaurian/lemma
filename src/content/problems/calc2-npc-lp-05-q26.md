---
id: "calc2-npc-lp-05-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 26
question_label: "B6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{x^{2}}{x^{4}+16}$$

## Hint

Factor $16$ out of the denominator and use the geometric series with ratio $-\frac{x^4}{16}$.

## Solution

For $|x| < 2$,

$$f(x) = \frac{x^{2}}{16} \cdot \frac{1}{1+\frac{x^{4}}{16}} = \frac{x^{2}}{16} \sum_{n=0}^{\infty} \left( -\frac{x^{4}}{16} \right)^{n} = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{4n+2}}{16^{n+1}}.$$

The first terms are

$$f(x) = \frac{x^{2}}{16} - \frac{x^{6}}{256} + \frac{x^{10}}{4096} - \cdots$$

The radius of convergence is $2$, since the geometric ratio satisfies $\left| \frac{x^4}{16} \right| < 1$ exactly when $|x| < 2$.
