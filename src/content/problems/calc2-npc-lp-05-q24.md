---
id: "calc2-npc-lp-05-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{x^{3} e^{-x}}{1+4x}$$

## Hint

Multiply the series of $e^{-x}$ by the geometric series $\frac{1}{1+4x} = \sum_{k=0}^{\infty} (-4x)^{k}$, then shift by $x^3$.

## Solution

For $|x| < \tfrac14$,

$$\frac{1}{1+4x} = \sum_{k=0}^{\infty} (-4)^{k} x^{k}, \qquad e^{-x} = \sum_{j=0}^{\infty} \frac{(-1)^{j} x^{j}}{j!}.$$

The product is $\sum_{m=0}^{\infty} c_m x^{m}$ with

$$c_m = \sum_{k=0}^{m} \frac{(-4)^{k} (-1)^{m-k}}{(m-k)!},$$

so

$$f(x) = x^{3} \sum_{m=0}^{\infty} c_m x^{m} = x^{3} - 5x^{4} + \frac{41}{2}x^{5} - \frac{493}{6}x^{6} + \frac{7889}{24}x^{7} - \cdots$$

valid for $|x| < \tfrac14$.
