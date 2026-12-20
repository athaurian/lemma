---
id: "calc2-ik22-cp-03b-q37"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 37
question_label: "B19"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q37.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \frac{2x}{(1+x)^{2}}$$

## Hint

Differentiate the geometric series $\frac{1}{1+x} = \sum_{n=0}^{\infty} (-1)^{n} x^{n}$.

## Solution

For $|x| < 1$,

$$\frac{1}{1+x} = \sum_{n=0}^{\infty} (-1)^{n} x^{n}.$$

Differentiating term by term,

$$-\frac{1}{(1+x)^{2}} = \sum_{n=1}^{\infty} (-1)^{n} n x^{n-1}, \qquad \text{so} \qquad \frac{1}{(1+x)^{2}} = \sum_{n=1}^{\infty} (-1)^{n-1} n x^{n-1} = \sum_{n=0}^{\infty} (-1)^{n}(n+1)x^{n}.$$

Multiplying by $2x$,

$$f(x) = \frac{2x}{(1+x)^{2}} = 2\sum_{n=0}^{\infty} (-1)^{n}(n+1)x^{n+1} = \sum_{n=1}^{\infty} 2(-1)^{n-1} n x^{n},$$

valid for $|x| < 1$.
