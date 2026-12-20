---
id: "calc2-npc-lp-05-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk deret Maclaurin untuk fungsi $f(x)$ yang diberikan sampai tingkat ke-5 (orde ke-5, i.e. $5^{\mathrm{th}}$ term).

$$f(x) = \ln(1+x)$$

## Hint

Integrate the geometric series $\frac{1}{1+x} = \sum (-1)^{n} x^{n}$ term by term.

## Solution

For $|x| < 1$,

$$\frac{1}{1+x} = \sum_{n=0}^{\infty} (-1)^{n} x^{n}.$$

Integrating from $0$ to $x$ (the series converges uniformly on $[0, x]$):

$$\ln(1+x) = \sum_{n=0}^{\infty} \frac{(-1)^{n} x^{n+1}}{n+1} = \sum_{n=1}^{\infty} \frac{(-1)^{n+1} x^{n}}{n}.$$

Up to the $x^{5}$ term:

$$f(x) = x - \frac{x^{2}}{2} + \frac{x^{3}}{3} - \frac{x^{4}}{4} + \frac{x^{5}}{5} - \cdots$$
