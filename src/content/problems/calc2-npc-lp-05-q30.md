---
id: "calc2-npc-lp-05-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-05-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk atau representasi deret pangkat dari fungsi berikut.

$$f(x) = \frac{x^{2}}{1-3x}$$

## Hint

Expand $\frac{1}{1-3x}$ as a geometric series and multiply by $x^2$.

## Solution

For $|x| < \tfrac13$,

$$\frac{1}{1-3x} = \sum_{n=0}^{\infty} 3^{n} x^{n},$$

so

$$f(x) = x^{2} \sum_{n=0}^{\infty} 3^{n} x^{n} = \sum_{n=0}^{\infty} 3^{n} x^{n+2} = x^{2} + 3x^{3} + 9x^{4} + 27x^{5} + \cdots$$

The radius of convergence is $\tfrac13$.
