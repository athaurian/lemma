---
id: "calc2-npc-lp-05-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 23
question_label: "B3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{\sin x}{1-x^{2}}$$

## Hint

Multiply the Maclaurin series of $\sin x$ by the geometric series $\frac{1}{1-x^2} = \sum_{j=0}^{\infty} x^{2j}$ and collect the coefficient of each odd power.

## Solution

For $|x| < 1$,

$$\frac{1}{1-x^{2}} = \sum_{j=0}^{\infty} x^{2j}, \qquad \sin x = \sum_{k=0}^{\infty} \frac{(-1)^{k} x^{2k+1}}{(2k+1)!}.$$

Multiplying and collecting powers $x^{2m+1}$ (with $k+j = m$):

$$f(x) = \sum_{m=0}^{\infty} \left( \sum_{k=0}^{m} \frac{(-1)^{k}}{(2k+1)!} \right) x^{2m+1} = x + \frac{5}{6}x^{3} + \frac{101}{120}x^{5} + \frac{4241}{5040}x^{7} + \cdots$$

valid for $|x| < 1$.
