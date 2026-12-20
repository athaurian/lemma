---
id: "calc2-ik22-cp-03b-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 27
question_label: "B9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q27.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah convergence set dari power series berikut.

$$\sum_{n=1}^{\infty} \frac{(x-1)^{n}}{(n-1)!}$$

## Hint

Apply the ratio test to the absolute values. The factorial in the denominator makes the ratio small.

## Solution

Let $u_n = \frac{(x-1)^n}{(n-1)!}$. For a fixed $x$,

$$\left|\frac{u_{n+1}}{u_n}\right| = \frac{|x-1|^{n+1}}{n!}\cdot\frac{(n-1)!}{|x-1|^{n}} = \frac{|x-1|}{n}.$$

For every fixed $x$, $\frac{|x-1|}{n} \to 0 < 1$, so by the ratio test the series converges absolutely for every real $x$.

The convergence set is therefore the whole real line:

$$(-\infty, \infty).$$

(The radius of convergence is $R = \infty$. For reference, the sum is $(x-1)e^{x-1}$.)
