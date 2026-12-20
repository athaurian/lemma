---
id: "calc2-ik22-cp-03b-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 30
question_label: "B12"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q30.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah convergence set dari power series berikut.

$$\sum_{n=1}^{\infty} n x^{n}$$

## Hint

Use the root test: $\sqrt[n]{n} \to 1$.

## Solution

Let $u_n = n x^n$. Applying the root test,

$$\sqrt[n]{|u_n|} = \sqrt[n]{n}\,|x| \longrightarrow |x|,$$

since $\sqrt[n]{n} \to 1$. The series converges absolutely when $|x| < 1$ and diverges when $|x| > 1$, so $R = 1$.

Endpoints:

- $x = 1$: $\sum n$ diverges.
- $x = -1$: $\sum n(-1)^n$ diverges, since the terms do not converge to zero.

Hence the convergence set is

$$(-1, 1).$$

(For reference, on this set the sum is $\frac{x}{(1-x)^2}$.)
