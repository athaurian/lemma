---
id: "calc2-npc-lp-05-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{x^{2} e^{x}}{1+2x}$$

## Hint

Multiply the series of $e^{x}$ by the geometric series $\frac{1}{1+2x} = \sum_{k=0}^{\infty} (-2x)^{k}$, then shift by $x^2$.

## Solution

For $|x| < \tfrac12$,

$$\frac{1}{1+2x} = \sum_{k=0}^{\infty} (-2)^{k} x^{k}, \qquad e^{x} = \sum_{j=0}^{\infty} \frac{x^{j}}{j!}.$$

The product is $\sum_{m=0}^{\infty} c_m x^{m}$ with

$$c_m = \sum_{k=0}^{m} \frac{(-2)^{k}}{(m-k)!},$$

so

$$f(x) = x^{2} \sum_{m=0}^{\infty} c_m x^{m} = x^{2} - x^{3} + \frac{5}{2}x^{4} - \frac{29}{6}x^{5} + \frac{233}{24}x^{6} - \cdots$$

valid for $|x| < \tfrac12$.
